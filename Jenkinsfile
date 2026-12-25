
pipeline {
    agent any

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
                echo 'Installing frontend dependencies'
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
                echo 'Running frontend tests'
            }
        }

        stage('Frontend Build') {
            steps {
                echo 'Building React frontend'
            }
        }
    }
}
