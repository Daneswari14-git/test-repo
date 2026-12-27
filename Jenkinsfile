pipeline {

 

    agent any

 

    options {

        timeout(time: 15, unit: 'MINUTES')

        timestamps()

    }

 

    stages {

 

        stage('Install Dependencies') {

            steps {

                bat 'npm ci'

            }

        }

 

        stage('Install Playwright Browser') {

            steps {

                bat 'npx playwright install chromium'

            }

        }

 

        stage('Run Playwright Tests') {

            steps {

                bat 'npx playwright test pom_oops_saucedemo.spec'

            }

        }

    }

 

    post {

        always {

            archiveArtifacts artifacts: 'test-results/**/*', allowEmptyArchive: true

        }

    }

}