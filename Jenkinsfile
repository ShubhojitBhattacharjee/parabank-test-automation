pipeline {
    agent any

    tools {
        nodejs 'NodeJS 25.2.1'   // Must match the exact NodeJS tool name in Jenkins
    }

    environment {
        PROJECT_DIR = '/Users/ayon/playwright/parabank-test-automation' // ✅ CHANGE THIS
    }

    stages {

        stage('Verify Node') {
            steps {
                sh '''
                  node -v
                  npm -v
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                sh '''
                  cd $PROJECT_DIR
                  npm install
                  npx playwright install --with-deps
                '''
            }
        }

        stage('Run Tests') {
            steps {
                sh '''
                  cd $PROJECT_DIR
                  npx playwright test
                '''
            }
        }

        stage('Publish Reports') {
            steps {
                publishHTML([
                    allowMissing: true,
                    alwaysLinkToLastBuild: true,
                    keepAll: true,
                    reportDir: "$PROJECT_DIR/playwright-report",
                    reportFiles: 'index.html',
                    reportName: 'Playwright Test Report'
                ])
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: "$PROJECT_DIR/playwright-report/**/*", allowEmptyArchive: true
            archiveArtifacts artifacts: "$PROJECT_DIR/test-results/**/*", allowEmptyArchive: true
        }
        failure {
            echo '✅ Jenkins pipeline executed but tests failed'
        }
        success {
            echo '✅ Jenkins pipeline executed successfully'
        }
    }
}
