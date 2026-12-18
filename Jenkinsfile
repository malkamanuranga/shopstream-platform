pipeline {
    agent any

    triggers {
        githubPush()
    }

    environment {
        REGISTRY = 'malkamanuranga'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Images') {
            steps {
                script {
                    def services = [
                        'api-gateway',
                        'auth-service',
                        'user-service',
                        'product-service',
                        'cart-service',
                        'order-service',
                        'payment-service',
                        'inventory-service',
                        'notification-service',
                        'analytics-service'
                    ]
                    services.each { svc ->
                        sh "docker build -t ${REGISTRY}/${svc}:${env.BUILD_NUMBER} -t ${REGISTRY}/${svc}:latest ./services/${svc}"
                    }
                }
            }
        }

        stage('Push Images') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
                    sh 'echo $DH_PASS | docker login -u $DH_USER --password-stdin'
                    script {
                        def services = [
                            'api-gateway',
                            'auth-service',
                            'user-service',
                            'product-service',
                            'cart-service',
                            'order-service',
                            'payment-service',
                            'inventory-service',
                            'notification-service',
                            'analytics-service'
                        ]
                        services.each { svc ->
                            sh "docker push ${REGISTRY}/${svc}:${env.BUILD_NUMBER}"
                            sh "docker push ${REGISTRY}/${svc}:latest"
                        }
                    }
                }
            }
        }
    }

    post {
        always {
            sh 'docker logout || true'
        }
        success {
            echo 'All images built and pushed successfully'
        }
        failure {
            echo 'Pipeline failed'
        }
    }
}

