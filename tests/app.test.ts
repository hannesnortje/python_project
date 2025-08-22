import { App } from '../src/app';

describe('App', () => {
    let app: App;
    
    beforeEach(() => {
        app = new App();
    });
    
    afterEach(() => {
        // Cleanup
    });
    
    test('should initialize without errors', () => {
        expect(app).toBeDefined();
    });
    
    test('should handle vi navigation keys', async () => {
        // TODO: Test vi keybindings
        expect(true).toBe(true);
    });
});
