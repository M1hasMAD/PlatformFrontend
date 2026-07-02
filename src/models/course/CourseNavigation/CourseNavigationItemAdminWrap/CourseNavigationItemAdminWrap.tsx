import React, { useState } from 'react';
import { useTranslation } from 'next-i18next';

import ControlBtn from '@/admin/ControlBtn';
import EditingShell from '@/admin/EditingShell';
import PanelButton from '@/admin/PanelButton';
import Popover from '@/ui/Popover';
import { Drag } from '@/ui/DragAndDrop';
import ClickOutside from '@/utils/ClickOutside';

import classNames from 'classnames';
import styles from './styles.module.css';

type Props = {
    id: string;
    index: number;
    children: React.ReactNode;
    popoverChildren?: React.ReactNode;
    isActive?: boolean;
    onAddClick: () => void;
    onEditClick: () => void;
    onRemoveClick: () => void;
};

const CourseNavigationItemAdminWrap = ({
    id,
    index,
    children,
    popoverChildren,
    isActive,
    onAddClick,
    onEditClick,
    onRemoveClick,
}: Props) => {
    const { t } = useTranslation('admin');
    const [popoverAnchorEl, setPopoverAnchorEl] = useState<HTMLElement | null>(null);
    const [isRemoveStarted, setIsRemoveStarted] = useState(false);
    const handleActionMenuOpen = (e: React.MouseEvent<HTMLElement>) => {
        setPopoverAnchorEl(e.currentTarget);
    };

    const handleActionMenuClose = () => {
        setPopoverAnchorEl(null);
    };

    const handleEditClick = () => {
        setPopoverAnchorEl(null);
        onEditClick();
    };

    const handleRemoveClick = () => {
        setPopoverAnchorEl(null);
        onRemoveClick();
    };
    const handleClickRemove = () => {
        if (isRemoveStarted) {
            handleRemoveClick();
        } else {
            setIsRemoveStarted(true);
        }
    };

    const handleClickRemoveOutside = () => {
        setIsRemoveStarted(false);
    };

    return (
        <Drag
            key={id}
            id={id}
            index={index}
        >
            {({ dragHandleProps, snapshot }) => {
                return (
                    <EditingShell
                        isActive={snapshot.isDragging || Boolean(popoverAnchorEl)}
                        controls={
                            <>
                                <ControlBtn
                                    variant='plus'
                                    onClick={onAddClick}
                                />
                                <ControlBtn
                                    variant='menu'
                                    attrs={dragHandleProps}
                                    onClick={handleActionMenuOpen}
                                />
                                <Popover
                                    isOpen={Boolean(popoverAnchorEl)}
                                    anchorEl={popoverAnchorEl}
                                    onClose={handleActionMenuClose}
                                >
                                    <PanelButton
                                        variant='edit'
                                        title={t('EDIT_TEXT')}
                                        onClick={handleEditClick}
                                    />
                                    {popoverChildren}
                                    {!isActive && (
                                        <ClickOutside onClickOutside={handleClickRemoveOutside}>
                                            <PanelButton
                                                variant='trash'
                                                title={t('DELETE_TEXT')}
                                                onClick={handleClickRemove}
                                                className={classNames({
                                                    [styles.removeStarted]: isRemoveStarted
                                                })}
                                            />
                                        </ClickOutside>
                                    )}
                                </Popover>
                            </>
                        }
                    >
                        {children}
                    </EditingShell>
                );
            }}
        </Drag>
    );
};

export default CourseNavigationItemAdminWrap;