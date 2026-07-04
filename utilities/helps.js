import fs from fs;

export class Helps {
    static async captureScreenshot(page, fileName){
        if(!fs.existsSync('screenshots')){
            fs.mkdirSync('screenshots');
        }
        await page.screenshot({
            path: `screenshots/${fileName}.png`,
            fullPage: true
        });
    
    }
}