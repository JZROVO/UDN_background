'use client';

import React, { useState } from 'react';
import { TextField, IconButton, Box, Chip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ClearIcon from '@mui/icons-material/Clear';

interface AddRemoveListInputProps {
  label?: string;
  value: string[]; // 父層控制
  onChange: (ids: string[]) => void; // 回傳更新後陣列
}

export default function AddRemoveListInput({
  label = '文章 ID',
  value,
  onChange,
}: AddRemoveListInputProps) {
  const [articleInput, setArticleInput] = useState('');

  // ⭐ 加入 ID
  const handleAddArticle = (idToAdd?: string) => {
    const id = (idToAdd ?? articleInput).trim();
    const safeValue = Array.isArray(value) ? value : [];

    if (!id || safeValue.includes(id)) return;

    const newIds = [...safeValue, id];
    onChange(newIds); // 父層接收永遠是陣列
    setArticleInput('');
  };

  // ⭐ 刪除 ID
  const handleRemoveArticle = (id: string) => {
    const safeValue = Array.isArray(value) ? value : [];
    const newIds = safeValue.filter((item) => item !== id);
    onChange(newIds);
  };

  // ⭐ 過濾掉非數字
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    // 只保留數字 0-9
    const filteredValue = inputValue.replace(/\D/g, '');
    setArticleInput(filteredValue);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* 輸入區 */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <TextField
          label={label}
          value={articleInput}
          onChange={handleInputChange} // 過濾非數字
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAddArticle();
            }
          }}
          size="small"
        />

        <IconButton color="primary" onClick={() => handleAddArticle()}>
          <AddIcon />
        </IconButton>
      </Box>

      {/* 顯示已加入 ID */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {(Array.isArray(value) ? value : []).map((id) => (
          <Chip
            key={id}
            label={id}
            onDelete={() => handleRemoveArticle(id)}
            deleteIcon={<ClearIcon />}
          />
        ))}
      </Box>
    </Box>
  );
}
