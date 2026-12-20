# GitHub Webhook to Jenkins

Every push to `main` triggers the Jenkins pipeline automatically.

## Flow

GitHub push -> webhook -> Jenkins -> build images -> push to Docker Hub

## Setup

1. In Jenkins, create a Pipeline job from SCM pointing to this repository.
2. In the job settings, enable "GitHub hook trigger for GITScm polling".
3. In GitHub, open Settings -> Webhooks -> Add webhook.
4. Payload URL: `http://<jenkins-host>:8081/github-webhook/`
5. Content type: `application/json`
6. Events: "Just the push event".
7. Save, then check the "Recent Deliveries" tab for a green tick.

## Local testing

Jenkins on localhost is not reachable from GitHub. Use a tunnel such as ngrok:

    ngrok http 8081

Use the generated HTTPS URL as the Payload URL.

## Notification service webhook

The notification-service also exposes `POST /webhooks/github`, which logs
incoming GitHub events. Received events can be listed at `GET /webhooks/events`.

## Ports

The api-gateway uses port 8080 locally, so run Jenkins on port 8081 (jenkins --httpPort=8081).


## Ports

The api-gateway uses port 8080 locally, so run Jenkins on port 8081 (jenkins --httpPort=8081).

