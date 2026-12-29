const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

test('Student Assignment Upload and Material Download', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/upload');

    await page.waitForTimeout(3000);
    console.log("Student assignment  portal opened");

    const filepath = path.join(__dirname, '..', 'Assignment.pdf');

    fs.writeFileSync(filepath, 'My web Automation Assignment');

    await page.locator('#file-upload').setInputFiles(filepath);

    await page.waitForTimeout(3000);

    console.log('Assignment selected');

    await page.locator('#file-submit').click();

    await page.waitForTimeout(3000);

    await expect(page.locator('h3')).toHaveText('File Uploaded!');
    await expect(page.locator('#uploaded-files')).toHaveText('Assignment.pdf');

    console.log('Assignment submitted successfully');

    await page.waitForTimeout(3000);

    await page.goto('https://the-internet.herokuapp.com/download');

    await page.waitForTimeout(3000);
    console.log('Study Material Page Opened');

    const downloadPromise = page.waitForEvent('download');

    await page.getByText('some-file.txt',{exact:true}).click();

    const downloadedPath = path.join(__dirname,'..','downloads');

    fs.mkdirSync(downloadedPath,{recursive:true});

    const fileName = (await downloadPromise).suggestedFilename();
    const savedFilePath = path.join(downloadedPath,fileName);

    await (await downloadPromise).saveAs(savedFilePath);

    expect(fs.existsSync(savedFilePath)).toBeTruthy();
    expect(fs.statSync(savedFilePath).size).toBeGreaterThan(0);

    console.log('Study material downloaded succesfully');

    console.log('Downloaded File',fileName);

    await page.waitForTimeout(5000);

});
