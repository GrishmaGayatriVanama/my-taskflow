pipeline {
    agent any

    parameters {
        choice(
            name: 'DEPLOY_ENV',
            choices: ['development', 'testing', 'production'],
            description: 'Select deployment environment'
        )
    }

    stages {

        stage('Checkout Confirmation') {
            steps {
                echo 'TaskFlow source code is available'
            }
        }

        stage('Backend Dependencies') {
            steps {
                dir('backend') {
                    bat 'npm install'
                }
            }
        }

        stage('Frontend Dependencies') {
            steps {
                dir('frontend') {
                    bat 'npm install'
                }
            }
        }

        stage('Backend Tests') {
            steps {
                dir('backend') {
                    bat 'npm test'
                }
            }
        }

        stage('Frontend Tests') {
            steps {
                dir('frontend') {
                    bat 'npm test'
                }
            }
        }

        stage('Frontend Build') {
            steps {
                dir('frontend') {
                    bat 'npm run build'
                }
            }
        }

        stage('Archive Frontend Build') {
            steps {
                archiveArtifacts artifacts: 'frontend/dist/**', fingerprint: true
            }
        }

        stage('Docker Check') {
                steps {
                    bat '"C:\\Program Files\\Docker\\Docker\\resources\\bin\\docker.exe" version'
                }
            }

        stage('Build Backend Docker Image') {
                steps {
                    bat '"C:\\Program Files\\Docker\\Docker\\resources\\bin\\docker.exe" build -t taskflow-backend:%BUILD_NUMBER% ./backend'
                }
            }

        stage('Build Frontend Nginx Docker Image') {
                steps {
                    bat '"C:\\Program Files\\Docker\\Docker\\resources\\bin\\docker.exe" build -f frontend/Dockerfile -t taskflow-frontend:%BUILD_NUMBER% .'
                }
            }

        stage('Validate Docker Compose') {
            steps {
                bat '"C:\\Program Files\\Docker\\Docker\\resources\\bin\\docker.exe" compose config'
            }
        }

        stage('Deploy TaskFlow') {
                steps {
                    bat '"C:\\Program Files\\Docker\\Docker\\resources\\bin\\docker.exe" compose -p taskflow up -d'
                }
            }

            stage('Smoke Tests') {
                steps {
                    bat 'curl -f http://localhost:8081'
                    bat 'curl -f http://localhost:8081/api/tasks'
                }
            }
    }
}
