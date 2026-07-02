/* eslint-disable @typescript-eslint/no-explicit-any */

export default class SpoilerTune {
    private readonly api: any;
    private blockContent: any;
    private data: { isSpoiler: boolean };

    private readonly _CSS = {
        classWrapper: 'cdx-spoiler-tune-wrapper',
        classInput: 'cdx-spoiler-tune-checkbox',
        classLabel: 'cdx-spoiler-tune-label',
        classBlockContent: 'ce-block-content-spoiler'
    };

    static get isTune(): boolean {
        return true;
    }

    constructor({ api, data }: { api: any; data: any }) {
        this.api = api;
        this.blockContent = null;
        this.data = {
            isSpoiler: false,
        };

        if (data && data.isSpoiler) {
            this.isSpoiler = data.isSpoiler;
        }
    }

    get isSpoiler(): boolean {
        return this.data.isSpoiler;
    }

    set isSpoiler(value: boolean) {
        this.data.isSpoiler = value;
    }

    setWrapper() {
        if (this.isSpoiler) {
            this.blockContent.classList.add(this._CSS.classBlockContent);
        } else {
            this.blockContent.classList.remove(this._CSS.classBlockContent);
        }
    }

    render(): HTMLDivElement {
        const container = document.createElement('div');
        container.classList.add(this._CSS.classWrapper);

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = 'spoilerTune';
        checkbox.checked = this.isSpoiler;
        checkbox.classList.add(this._CSS.classInput);

        const label = document.createElement('label');
        label.innerHTML = 'Spoiler formating';
        label.setAttribute('for', 'spoilerTune');
        label.classList.add(this._CSS.classLabel);

        container.appendChild(checkbox);
        container.appendChild(label);

        checkbox.addEventListener('change', () => {
            console.log(checkbox.checked);
            this.isSpoiler = checkbox.checked;
            this.setWrapper();
        });

        return container;
    }

    wrap(blockContent: any): any {
        this.blockContent = blockContent;

        this.setWrapper();

        return blockContent;
    }

    save(): { isSpoiler: boolean } {
        return this.data;
    }
}