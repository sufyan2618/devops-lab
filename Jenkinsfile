pipeline {
    agent any

    environment {
        IMAGE_NAME     = 'inventory-api'
        CONTAINER_NAME = 'inventory-api'
        APP_PORT       = '3000'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'node -v && npm -v'
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh "docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} -t ${IMAGE_NAME}:latest ."
            }
        }

        stage('Deploy') {
            steps {
                sh """
                    docker rm -f ${CONTAINER_NAME} || true
                    docker run -d --name ${CONTAINER_NAME} --restart unless-stopped \
                        -p ${APP_PORT}:3000 ${IMAGE_NAME}:${BUILD_NUMBER}
                """
                // give node a couple of seconds to start then check health
                sh "sleep 5 && curl -fs http://localhost:${APP_PORT}/health"
            }
        }
    }

    post {
        success {
            echo 'Pipeline finished, app deployed on port 3000'
        }
        failure {
            echo 'Pipeline failed, deployment was skipped'
        }
    }
}
