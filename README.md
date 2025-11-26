# Akeneo Hook Integration POC

This is a Proof of Concept (POC) for integrating with Akeneo's Product PreSave hooks and brand picker. 
The application validates product data before it's saved in Akeneo PIM and integrate a custom brand picker UI extension.

## Prerequisites

- Node.js (v22 or higher)
- npm
- A SaaS Akeneo PIM instance
- ngrok (for local development and testing)

## Setup

### 1. Environment Configuration

Create a `.env` file in the root directory of the project with the following variables:

```env
AKENEO_API_URL=https://your-akeneo-instance.cloud.akeneo.com
AKENEO_API_CLIENT_ID=your_client_id
AKENEO_API_SECRET=your_client_secret
AKENEO_API_USERNAME=your_username
AKENEO_API_PASSWORD=your_password
```

### 2. Installation

```bash
npm install
```

### 3. Running the Application

```bash
npm run dev
```

### 4. Configure Akeneo UI Extension
To set up the webhook in Akeneo PIM, use the following API request:
```bash
curl --location --request PUT 'https://your-akeneo-instance.cloud.akeneo.com/api/rest/v1/http-hook' \
--header 'Authorization: Bearer xxxx' \
--header 'Content-Type: application/json' \
--data '{
    "hookType": "product.preSave",
    "failureMode": "allow-save",
    "endpoint": "https://your-ngrok-url.ngrok-free.app/api/product/validate",
    "secret": "secret", 
    "headers": {
        "some-custom-header": "yes"
    }
}'
```

You can also set up the brand picker using the Akeneo UI Extension as described in the [Akeneo documentation](https://api.akeneo.com/extensions/iframe.html).

## Features

### SKU Duplication Validation

The application validates that there are no duplicate SKUs across suppliers before saving product data to Akeneo.

### Product PreSave Hook Response

The hook returns responses conforming to Akeneo's Product PreSave hook schema, including attribute\-level and global errors.

## Development with ngrok

To test the webhook integration locally:

1. Start your development server
2. Start ngrok: `ngrok http 3000`
3. Copy the ngrok URL (e.g., `https://18bbc35777d8.ngrok-free.app`)
4. Configure this URL as your webhook endpoint in Akeneo PIM.

Example of API request to set-up the webhook endpoint:
```bash
curl --location --request PUT 'https://your-akeneo-instance.cloud.akeneo.com/api/rest/v1/http-hook' \
--header 'Authorization: Bearer xxxx' \
--header 'Content-Type: application/json' \
--data '{
    "hookType": "product.preSave",
    "failureMode": "allow-save",
    "endpoint": "https://18bbc35777d8.ngrok-free.app/api/product/validate",
    "secret": "secret",
    "headers": {
        "some-custom-header": "yes"
    }
}'
```

## API Response Format

The hook responds with the following JSON structure:

```json
{
  "errors": [
    {
      "attribute": {
        "code": "string",
        "scope": "string|null",
        "locale": "string|null",
        "invalid_value": "string|null"
      },
      "message": "string"
    }
  ]
}
```

Or for global errors:

```json
{
  "errors": [
    {
      "global": true,
      "message": "string"
    }
  ]
}
```

## License

This is a POC for demonstration purposes.
