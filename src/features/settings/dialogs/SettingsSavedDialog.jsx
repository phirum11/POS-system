import React from 'react'
import ConfirmDialog from '../../../components/shared/ConfirmDialog'

const SettingsSavedDialog = ({ open, onClose }) => {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onClose}
      title="បានរក្សាទុកការកំណត់"
      description="ការផ្លាស់ប្តូរទាំងអស់ត្រូវបានអនុវត្តរួចរាល់"
      confirmLabel="យល់ព្រម"
    />
  )
}

export default SettingsSavedDialog
