'use client';
import React from 'react';
import Modal from './Modal';
import Button from './Button';

/**
 * Clean & Compact Confirmation Dialog with Scheme & Header Styling
 */
export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Pengesahan Diperlukan',
  message,
  confirmLabel = 'Sahkan Tindakan',
  cancelLabel = 'Batal',
  variant = 'primary',
  theme = 'light',
  scheme = 'teal',
  isLoading = false,
  icon,
  size = 'sm',
  modalStyle = 'glass',
  borderRadius,
  shadowStyle,
  topAccent
}) {
  const variantConfig = {
    primary: { modalVariant: 'default', defaultIcon: '✨', btnVariant: 'primary' },
    danger:  { modalVariant: 'danger',  defaultIcon: '🗑️', btnVariant: 'danger'  },
    warning: { modalVariant: 'warning', defaultIcon: '⚠️', btnVariant: 'warning' },
    success: { modalVariant: 'success', defaultIcon: '✓',  btnVariant: 'success' },
    purple:  { modalVariant: 'purple',  defaultIcon: '🔮', btnVariant: 'purple'  },
  }[variant] || { modalVariant: 'default', defaultIcon: '✨', btnVariant: 'primary' };

  return (
    <Modal
      isOpen={isOpen}
      onClose={isLoading ? undefined : onClose}
      title={title}
      icon={icon || variantConfig.defaultIcon}
      variant={variantConfig.modalVariant}
      scheme={scheme}
      theme={theme}
      size={size}
      modalStyle={modalStyle}
      borderRadius={borderRadius}
      shadowStyle={shadowStyle}
      topAccent={topAccent}
      showCloseButton={!isLoading}
      closeOnOverlayClick={!isLoading}
      closeOnEsc={!isLoading}
      footer={
        <>
          <Button
            size="md"
            variant="secondary"
            theme={theme}
            disabled={isLoading}
            onClick={onClose}
          >
            {cancelLabel}
          </Button>
          <Button
            size="md"
            variant={variantConfig.btnVariant}
            theme={theme}
            isLoading={isLoading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div style={{ color: theme === 'dark' ? '#cbd5e1' : '#334155', fontSize: '0.92rem', lineHeight: 1.6 }}>
        {message}
      </div>
    </Modal>
  );
}

/**
 * Clean & Compact Alert Dialog with Scheme & Header Styling
 */
export function AlertDialog({
  isOpen,
  onClose,
  title,
  message,
  type = 'info',
  theme = 'light',
  scheme = 'teal',
  buttonLabel = 'Tutup',
  size = 'sm',
  modalStyle = 'glass',
  borderRadius,
  shadowStyle,
  topAccent
}) {
  const typeConfig = {
    info:    { variant: 'default', btnVariant: 'primary', icon: 'ℹ️', titleDefault: 'Maklumat' },
    success: { variant: 'success', btnVariant: 'success', icon: '✓',  titleDefault: 'Operasi Berjaya' },
    warning: { variant: 'warning', btnVariant: 'warning', icon: '⚠️', titleDefault: 'Perhatian' },
    danger:  { variant: 'danger',  btnVariant: 'danger',  icon: '✕',  titleDefault: 'Ralat' }
  }[type] || { variant: 'default', btnVariant: 'primary', icon: 'ℹ️', titleDefault: 'Maklumat' };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title || typeConfig.titleDefault}
      icon={typeConfig.icon}
      variant={typeConfig.variant}
      scheme={scheme}
      theme={theme}
      size={size}
      modalStyle={modalStyle}
      borderRadius={borderRadius}
      shadowStyle={shadowStyle}
      topAccent={topAccent}
      footer={
        <Button
          size="md"
          variant={typeConfig.btnVariant}
          theme={theme}
          onClick={onClose}
        >
          {buttonLabel}
        </Button>
      }
    >
      <div style={{ color: theme === 'dark' ? '#cbd5e1' : '#334155', fontSize: '0.92rem', lineHeight: 1.6 }}>
        {message}
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
