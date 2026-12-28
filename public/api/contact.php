<?php
/**
 * DCS International LLP — Optional Hostinger Shared Hosting Enquiry Endpoint
 *
 * Activation steps on Hostinger:
 * 1. Set $RECIPIENT_EMAIL to your official DCS inbox.
 * 2. Set $SENDER_EMAIL to a mailbox hosted on your Hostinger domain
 *    (e.g. noreply@yourdomain.com) so SPF/DKIM authentication passes.
 * 3. Build the frontend with VITE_ENQUIRY_API_ENDPOINT="/api/contact.php"
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

// --- Configure these two values before enabling live delivery ---
$RECIPIENT_EMAIL = getenv('DCS_CONTACT_TO') ?: '';
$SENDER_EMAIL    = getenv('DCS_CONTACT_FROM') ?: '';
$MAX_BODY_BYTES  = 32768;

$ALLOWED_CATEGORIES = [
    'International Business Representation',
    'Strategic Sourcing',
    'India Market Entry',
    'Business Development',
    'Consulting & Advisory',
    'Manufacturing Partnerships',
    'Sustainable Ventures',
    'Other',
];

function respond(int $status, array $payload): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function clean_header_value(string $value): string {
    return trim(preg_replace('/[\r\n\0]+/', ' ', $value) ?? '');
}

function clean_text(string $value, int $maxLength): string {
    $trimmed = trim(str_replace("\0", '', $value));
    if (function_exists('mb_substr')) {
        return mb_substr($trimmed, 0, $maxLength, 'UTF-8');
    }
    return substr($trimmed, 0, $maxLength);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// Same-origin check when Origin header is present
if (!empty($_SERVER['HTTP_ORIGIN']) && !empty($_SERVER['HTTP_HOST'])) {
    $originHost = parse_url($_SERVER['HTTP_ORIGIN'], PHP_URL_HOST);
    $serverHost = preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST']);
    if (!$originHost || strcasecmp($originHost, $serverHost) !== 0) {
        respond(403, ['ok' => false, 'error' => 'Cross-origin request rejected.']);
    }
}

// Refuse to report success if recipient mailbox has not been configured yet
if ($RECIPIENT_EMAIL === '' || !filter_var($RECIPIENT_EMAIL, FILTER_VALIDATE_EMAIL)) {
    respond(503, [
        'ok' => false,
        'error' => 'Contact delivery is not configured yet. Set the recipient mailbox in api/contact.php.',
    ]);
}

$rawBody = file_get_contents('php://input', false, null, 0, $MAX_BODY_BYTES + 1);
if ($rawBody === false || $rawBody === '' || strlen($rawBody) > $MAX_BODY_BYTES) {
    respond(400, ['ok' => false, 'error' => 'Invalid request payload size.']);
}

$data = json_decode($rawBody, true);
if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'Invalid JSON payload.']);
}

// Honeypot check
if (!empty($data['website']) && trim((string) $data['website']) !== '') {
    respond(400, ['ok' => false, 'error' => 'Automated submission rejected.']);
}

$fullName        = clean_text((string) ($data['fullName'] ?? ''), 120);
$companyName     = clean_text((string) ($data['companyName'] ?? ''), 160);
$businessEmail   = clean_header_value(clean_text((string) ($data['businessEmail'] ?? ''), 180));
$country         = clean_text((string) ($data['country'] ?? ''), 100);
$phoneNumber     = clean_text((string) ($data['phoneNumber'] ?? ''), 40);
$natureOfEnquiry = clean_text((string) ($data['natureOfEnquiry'] ?? ''), 80);
$industry        = clean_text((string) ($data['industry'] ?? ''), 120);
$message         = clean_text((string) ($data['message'] ?? ''), 4000);

if (strlen($fullName) < 2 || strlen($companyName) < 2 || strlen($country) < 2 || strlen($industry) < 2) {
    respond(422, ['ok' => false, 'error' => 'Please complete all required fields.']);
}

if (!filter_var($businessEmail, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'Please provide a valid business email address.']);
}

if ($phoneNumber !== '' && !preg_match('/^[+\d\s().-]{6,22}$/', $phoneNumber)) {
    respond(422, ['ok' => false, 'error' => 'Please provide a valid phone number.']);
}

if (!in_array($natureOfEnquiry, $ALLOWED_CATEGORIES, true)) {
    respond(422, ['ok' => false, 'error' => 'Please select a valid enquiry category.']);
}

if (strlen($message) < 20) {
    respond(422, ['ok' => false, 'error' => 'Please provide at least 20 characters in your message.']);
}

$referenceCode = 'DCS-' . strtoupper(substr(bin2hex(random_bytes(4)), 0, 8));
$submittedAt   = gmdate('Y-m-d H:i:s') . ' UTC';

$subject = clean_header_value(
    "[DCS Enquiry {$referenceCode}] {$natureOfEnquiry} - {$companyName}"
);

$bodyLines = [
    'DCS INTERNATIONAL LLP — NEW BUSINESS ENQUIRY',
    str_repeat('-', 48),
    "Reference: {$referenceCode}",
    "Submitted: {$submittedAt}",
    '',
    "Full Name: {$fullName}",
    "Company Name: {$companyName}",
    "Business Email: {$businessEmail}",
    "Country: {$country}",
    'Phone Number: ' . ($phoneNumber !== '' ? $phoneNumber : 'Not provided'),
    "Nature of Enquiry: {$natureOfEnquiry}",
    "Industry: {$industry}",
    '',
    'Message:',
    $message,
];
$body = implode("\r\n", $bodyLines);

$serverHost = preg_replace('/[^a-zA-Z0-9.-]/', '', preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? 'localhost'));
$fromEmail = ($SENDER_EMAIL !== '' && filter_var($SENDER_EMAIL, FILTER_VALIDATE_EMAIL))
    ? $SENDER_EMAIL
    : "noreply@{$serverHost}";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: DCS International LLP Website <' . clean_header_value($fromEmail) . '>',
    'Reply-To: ' . $businessEmail,
    'X-Mailer: PHP/' . PHP_VERSION,
];

$sent = @mail($RECIPIENT_EMAIL, $subject, $body, implode("\r\n", $headers));

if (!$sent) {
    respond(502, [
        'ok' => false,
        'error' => 'Unable to send email through the mail server. Please verify Hostinger mail settings or copy your enquiry summary.',
    ]);
}

respond(200, [
    'ok' => true,
    'referenceCode' => $referenceCode,
]);
