import dynamic from 'next/dynamic';

const Editor = dynamic(() => import('./EditorInstance'), {
    ssr: false,
});

export default Editor;
