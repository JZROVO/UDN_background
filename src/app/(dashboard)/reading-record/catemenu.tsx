'use client';

import React, { useMemo } from 'react';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  OutlinedInput,
  Box,
  Chip,
  SelectChangeEvent,
} from '@mui/material';
import { useTheme, Theme } from '@mui/material/styles';
import { CATEGORIES, SubCategory } from '@/data/cate';

interface Props {
  categories: number[];
  subCategories: number[];
  onCategoryChange: (value: number[]) => void;
  onSubCategoryChange: (value: number[]) => void;
}

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;

const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 280,
    },
  },
};

function getStyles(name: string, selected: readonly string[], theme: Theme) {
  return {
    fontWeight: selected.includes(name)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

export default function CategorySelect({
  categories,
  subCategories,
  onCategoryChange,
  onSubCategoryChange,
}: Props) {
  const theme = useTheme();

  // ⭐ 計算可選子分類
  const currentSubCategories: SubCategory[] = useMemo(() => {
    const allSubs = categories.flatMap((catId) => {
      const cat = CATEGORIES.find((c) => c.cate_id === catId);
      return cat ? cat.submenu : [];
    });

    const map = new Map<number, SubCategory>();
    allSubs.forEach((sub) => map.set(sub.sub_id, sub));

    return Array.from(map.values());
  }, [categories]);

  // ⭐ 母分類改變
  const handleCategoryChange = (
    event: SelectChangeEvent<typeof categories>
  ) => {
    const {
      target: { value },
    } = event;

    const newCategories =
      typeof value === 'string'
        ? value.split(',').map(Number)
        : value.map(Number);

    onCategoryChange(newCategories);

    // 清除無效子分類
    const validSub = subCategories.filter((subId) =>
      newCategories.some((catId) =>
        CATEGORIES.find((c) => c.cate_id === catId)?.submenu.some(
          (s) => s.sub_id === subId
        )
      )
    );

    onSubCategoryChange(validSub);
  };

  // ⭐ 子分類改變
  const handleSubCategoryChange = (
    event: SelectChangeEvent<typeof subCategories>
  ) => {
    const {
      target: { value },
    } = event;

    onSubCategoryChange(
      typeof value === 'string'
        ? value.split(',').map(Number)
        : value.map(Number)
    );
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* ⭐ 母分類 */}
      <FormControl fullWidth>
        <InputLabel>cate01</InputLabel>
        <Select
          multiple
          value={categories}
          onChange={handleCategoryChange}
          input={<OutlinedInput label="cate01" />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((id) => {
                const name =
                  CATEGORIES.find((c) => c.cate_id === id)?.cate_name || id;

                return <Chip key={id} label={name} />;
              })}
            </Box>
          )}
          MenuProps={MenuProps}
        >
          {CATEGORIES.map((cat) => (
            <MenuItem
              key={cat.cate_id}
              value={cat.cate_id}
              style={getStyles(
                cat.cate_name,
                categories.map(String),
                theme
              )}
            >
              {cat.cate_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* ⭐ 子分類 */}
      <FormControl fullWidth disabled={currentSubCategories.length === 0}>
        <InputLabel>cate02</InputLabel>
        <Select
          multiple
          value={subCategories}
          onChange={handleSubCategoryChange}
          input={<OutlinedInput label="cate02" />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((id) => {
                const name =
                  currentSubCategories.find((s) => s.sub_id === id)
                    ?.sub_name || id;

                return <Chip key={id} label={name} />;
              })}
            </Box>
          )}
          MenuProps={MenuProps}
        >
          {currentSubCategories.map((sub) => (
            <MenuItem
              key={sub.sub_id}
              value={sub.sub_id}
              style={getStyles(
                sub.sub_name,
                subCategories.map(String),
                theme
              )}
            >
              {sub.sub_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}
