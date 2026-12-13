pipeline {
    agent any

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
                        'auth-service',
                        'user-service',
                        'product-service',
                        'cart-service',
                        'order-service',
                        'payment-service',
                        'inventory-service'
                    ]
                    services.each { svc ->
                        sh "docker build -t ${REGISTRY}/${svc}:${env.BUILD_NUMBER} ./services/${svc}"
                    }
                }
            }
        }
    }

    post {
        success {
            echo 'All images built successfully'
        }
        failure {
            echo 'Pipeline failed'
        }
    }
}
