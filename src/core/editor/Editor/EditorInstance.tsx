import React, { useState, useEffect, useId } from 'react';
import EditorJS from '@editorjs/editorjs';

import { debounce } from '@/utils/debounce';
import { tools } from './tools';
import { EditorDataType } from '../types';

import styles from './styles.module.css';

type Props = {
    data?: EditorDataType;
    onEditorChange?: (data: EditorDataType | null) => void;
};

const EditorInstance = ({ data, onEditorChange }: Props) => {
    const id = useId();
    const [editor, setEditor] = useState<EditorJS | null>(null);

    useEffect(() => {
        setEditor((prevEditor) => {
            if (!prevEditor) {
                return new EditorJS({
                    holder: id,
                    tools: tools,
                    data: data || undefined,
                    onChange: debounce(async (api) => {
                        const data = await api.saver.save();
        
                        if (onEditorChange) {
                            onEditorChange(data as EditorDataType);
                        }
                    }, 50),
                });
            }
            return null;
        });
        return () => {
            if (editor) {
                editor.destroy();
            }
        };
    }, []);

    return <div id={id} className={styles.editorInstance}></div>;
};

export default EditorInstance;
