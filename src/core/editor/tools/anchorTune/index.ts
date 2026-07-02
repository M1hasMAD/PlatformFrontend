/* eslint-disable @typescript-eslint/no-explicit-any */

export default class AnchorTune {
    private readonly api: any;
    private blockContent: any;
    private data: { anchor?: string };

    private readonly _CSS = {
        classWrapper: 'cdx-anchor-tune-wrapper',
        classInput: 'cdx-anchor-tune-input',
    };

    static get isTune(): boolean {
        return true;
    }

    constructor({ api, data }: { api: any; data: any }) {
        this.api = api;
        this.blockContent = null;
        this.data = {
            anchor: undefined,
        };

        if (data && data.anchor) {
            this.anchor = data.anchor;
        }
    }

    get anchor(): string {
        return this.data.anchor || '';
    }

    set anchor(anchor: string) {
        anchor = anchor.replace(/[^a-z0-9_-]/gi, '');
        console.log(anchor);
        if (anchor.length > 0) {
            this.data.anchor = anchor;
        } else {
            this.data.anchor = undefined;
        }
    }

    render(): HTMLDivElement {
        const wrapper = document.createElement('div');
        wrapper.classList.add(this._CSS.classWrapper);

        const wrapperInput = document.createElement('input');
        wrapperInput.placeholder = this.api.i18n.t('# Anchor');
        wrapperInput.classList.add(this._CSS.classInput);
        wrapperInput.value = this.anchor;

        wrapperInput.addEventListener('change', (event: Event) => {
            this.anchor = (event.target as HTMLInputElement).value;

            if (this.blockContent && this.anchor) {
                this.blockContent.setAttribute('id', this.anchor);
            }
        });

        wrapper.appendChild(wrapperInput);

        return wrapper;
    }

    wrap(blockContent: any): any {
        this.blockContent = blockContent;

        return blockContent;
    }

    save(): { anchor?: string } | undefined {
        if (!this.data.anchor) {
            return undefined;
        }

        return this.data;
    }
}