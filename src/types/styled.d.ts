import 'styled-components';

declare module 'styled-components' {
    export interface DefaultTheme {
        colors: {
        primary: string;
        secondary: string;
        white: string;
        error: string;
        };
        breakpoints: {
        mobile: string;
        tablet: string;
        };
    }
}