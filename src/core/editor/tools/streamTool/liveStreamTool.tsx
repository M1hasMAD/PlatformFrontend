import React from 'react';
import ReactDOM from 'react-dom/client';
import LiveStream from './LiveStream';

export type Timezone = {
    alias: string;
    zoneId: string;
};

type LiveStreamData = {
    title: string;
    url: string;
    date: string;
    zoneId: string;
    alias: string;
};

type LiveStreamToolType = {
    title: string;
    url: string;
    date: string;
    timezone: Timezone;
    api: any;
    wrapper?: HTMLDivElement;
    render(): HTMLDivElement;
    handleChangeTitle(value: string): void;
    handleChangeTimezone(value: Timezone): void;
    handleChangeDate(value: string): void;
    handleChangeUrl(value: string): void;
    save(): LiveStreamData | void;
};

class LiveStreamTool implements LiveStreamToolType {
    title: string;
    url: string;
    date: string;
    timezone: Timezone;
    wrapper: HTMLDivElement | undefined;
    api: any;

    static get toolbox(): { title: string; icon: string } {
        return {
            title: 'Live Stream',
            icon: '',
        };
    }
    constructor({ data, api }: { data: LiveStreamData; api: any }) {
        this.wrapper = undefined;

        this.title = data.title || '';
        this.url = data?.url || '';
        this.date = data?.date || '';
        this.timezone = {
            zoneId: data?.zoneId || '',
            alias: data?.alias || '',
        };

        this.api = api;
    }

    render() {
        this.wrapper = document.createElement('div');

        this.wrapper.classList.add('live-stream-tool-wrapper');
        ReactDOM.createRoot(this.wrapper).render(
            <LiveStream
                titleDefault={this.title}
                urlDefault={this.url}
                dateDefault={this.date}
                timezoneDefault={this.timezone}
                onChangeTitle={(value) => this.handleChangeTitle(value)}
                onChangeUrl={(value) => this.handleChangeUrl(value)}
                onChangeDate={(value) => this.handleChangeDate(value)}
                onChangeTimezone={(value) => this.handleChangeTimezone(value)}
            />
        );

        return this.wrapper;
    }

    handleChangeTitle = (value: string): void => {
        if (this.title !== value) {
            this.title = value;
            this.save();
        }
    };

    handleChangeTimezone = (value: Timezone): void => {
        if (
            this.timezone.zoneId !== value.zoneId &&
            this.timezone.alias !== value.alias
        ) {
            this.timezone = value;
            this.save();
        }
    };

    handleChangeDate = (value: string): void => {
        if (this.date !== value) {
            this.date = value;
            this.save();
        }
    };

    handleChangeUrl = (value: string): void => {
        if (this.url !== value) {
            this.url = value;
            this.save();
        }
    };
    save(): LiveStreamData | void {
        if (!(this.timezone.zoneId && this.date)) {
            return;
        }

        return {
            title: this.title,
            url: this.url,
            date: this.date,
            ...this.timezone,
        };
    }
}

export default LiveStreamTool;
