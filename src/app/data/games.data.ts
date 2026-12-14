export class Games{
    private static readonly games = [
        {
            id: 'tic-tac-toe',
            title: 'tic tac toe',
            isActive: true, //show in app
            isUnderDevelopment: false,
            routerLink: '/tic-tac-toe'
        },
        {
            id: 'connect4',
            title: 'Connect 4',
            isActive: true, //show in app
            isUnderDevelopment: true,
        },
        {
            id: 'chain-reaction',
            title: 'chain reaction',
            isActive: true, //show in app
            isUnderDevelopment: false,
            routerLink: '/chain-reaction'
        },
    ];

    private static readonly colors = [
        '#FF5733', // Vivid Red
        '#FFC300', // Vivid Yellow
        '#36A2EB', // Vivid Blue
        '#4CAF50', // Vivid Green
        '#9B59B6', // Vivid Purple
        '#E74C3C', // Strong Red
        '#F39C12', // Strong Orange
        '#3498DB', // Strong Blue
        '#2ECC71', // Strong Green
        '#8E44AD'  // Strong Purple
      ];

    public static getAll(){
        return JSON.parse(JSON.stringify(this.games)) as typeof this.games;
    }

    public static getColors(colorLen: number){
        return this.colors.slice(0, colorLen);
    }
}