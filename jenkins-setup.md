# Jenkins Setup Guide for Playwright Test Automation

## Prerequisites
- Jenkins installed locally
- NodeJS plugin installed in Jenkins
- HTML Publisher plugin installed in Jenkins

## Jenkins Configuration Steps

### 1. Install Required Jenkins Plugins
Navigate to: `Manage Jenkins` → `Manage Plugins` → `Available`

Install:
- **NodeJS Plugin**
- **HTML Publisher Plugin**
- **Pipeline Plugin** (usually pre-installed)

### 2. Configure NodeJS in Jenkins
1. Go to `Manage Jenkins` → `Global Tool Configuration`
2. Scroll to `NodeJS` section
3. Click `Add NodeJS`
4. Name: `NodeJS` (must match the name in Jenkinsfile)
5. Select a Node version (e.g., NodeJS 18.x or later)
6. Save

### 3. Create Jenkins Pipeline Job

#### Option A: Pipeline from SCM (Recommended)
1. Click `New Item`
2. Enter job name: `ParaBank-Playwright-Tests`
3. Select `Pipeline` and click OK
4. Under `Pipeline` section:
   - Definition: `Pipeline script from SCM`
   - SCM: `Git`
   - Repository URL: Your repository URL
   - Branch: `*/main` (or your branch)
   - Script Path: `Jenkinsfile`
5. Click `Save`

#### Option B: Pipeline Script (Local Testing)
1. Click `New Item`
2. Enter job name: `ParaBank-Playwright-Tests`
3. Select `Pipeline` and click OK
4. Under `Pipeline` section:
   - Definition: `Pipeline script`
   - Copy the content from `Jenkinsfile` into the script box
5. Click `Save`

### 4. Configure Build Triggers (Optional)
- **Poll SCM**: Schedule: `H/5 * * * *` (checks every 5 minutes)
- **GitHub hook trigger**: For automatic builds on push
- **Build periodically**: Schedule: `H 2 * * *` (runs daily at 2 AM)

### 5. Run the Pipeline
1. Click on your pipeline job
2. Click `Build Now`
3. Monitor the build progress in `Console Output`
4. View test reports in `Playwright Test Report` link after build completes

## Pipeline Stages Explained

1. **Checkout**: Pulls the latest code from repository
2. **Install Dependencies**: Installs npm packages and Playwright browsers
3. **Run Tests**: Executes the Playwright test suite
4. **Publish Reports**: Publishes HTML test reports

## Accessing Test Reports
- After build completion, click on the build number
- Click `Playwright Test Report` in the left sidebar
- View detailed test results, screenshots, and videos

## Troubleshooting

### Issue: NodeJS not found
**Solution**: Ensure NodeJS is configured in Global Tool Configuration with name `NodeJS`

### Issue: Playwright browsers not installed
**Solution**: The pipeline includes `npx playwright install --with-deps` to install browsers

### Issue: Permission denied
**Solution**: Ensure Jenkins has proper permissions to execute shell commands

### Issue: Tests fail in headless mode
**Solution**: Tests run in headed mode by default. For Jenkins, modify playwright.config.ts or use `--headed=false` flag

## Running Tests in Headless Mode for CI/CD
To run tests in headless mode in Jenkins, modify the Run Tests stage:
```groovy
stage('Run Tests') {
    steps {
        sh 'npx playwright test --headed=false'
    }
}
```
