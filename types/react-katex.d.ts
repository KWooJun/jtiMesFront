// types/react-katex.d.ts (프로젝트 루트에 생성)

declare module 'react-katex' {
    import { ComponentType } from 'react';

    export interface KatexProps {
        math: string;
        errorColor?: string;
        renderError?: (error: Error) => React.ReactNode;
    }

    export const InlineMath: ComponentType<KatexProps>;
    export const BlockMath: ComponentType<KatexProps>;
}