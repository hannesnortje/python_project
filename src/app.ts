import * as blessed from 'blessed';

export class App {
    private screen: blessed.Widgets.Screen;
    
    constructor() {
        this.screen = blessed.screen({
            smartCSR: true,
            title: 'TypeScript Terminal File Manager'
        });
        
        this.setupKeyHandlers();
    }
    
    private setupKeyHandlers(): void {
        this.screen.key(['escape', 'q', 'C-c'], () => {
            process.exit(0);
        });
        
        // Vi keybindings
        this.screen.key(['h', 'j', 'k', 'l'], (ch, key) => {
            this.handleViNavigation(key.name);
        });
    }
    
    private handleViNavigation(key: string): void {
        // TODO: Implement vi navigation
        console.log(`Vi key pressed: ${key}`);
    }
    
    async start(): Promise<void> {
        // TODO: Initialize file manager UI
        console.log('Starting TypeScript Terminal File Manager...');
        
        this.screen.render();
    }
}
