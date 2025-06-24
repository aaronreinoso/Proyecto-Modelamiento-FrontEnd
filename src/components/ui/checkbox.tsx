import {
  Box,
  CheckboxControl,
  CheckboxHiddenInput,
  CheckboxIndicator,
  CheckboxLabel,
  CheckboxRoot,
  Flex,
  Text,
} from "@chakra-ui/react";
import { useColorModeValue } from "./color-mode";

interface GenericCheckboxProps {
  id: string;
  name?: string;
  value: string;
  label: string;
  isChecked: boolean;
  onChange: (checked: boolean, value: string) => void;

  isDisabled?: boolean;
  description?: string;
  size?: "sm" | "md" | "lg";
  colorScheme?: string;
}

const GenericCheckbox = ({
  id,
  name,
  value,
  label,
  isChecked,
  onChange,
  isDisabled = false,
  description,
  size = "md",
  colorScheme = "blue",
}: GenericCheckboxProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.checked, value);
  };

  // 🎨 Se adapta al modo actual
  const labelColor = useColorModeValue("gray.800", "gray.100");
  const descriptionColor = useColorModeValue("gray.600", "gray.400");

  return (
    <CheckboxRoot
      id={id}
      value={value}
      checked={isChecked}
      disabled={isDisabled}
      size={size}
      colorScheme={colorScheme}
    >
      <CheckboxHiddenInput name={name} onChange={handleChange} />
      <Flex align="center" gap={2}>
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
        <Box>
          <CheckboxLabel color={labelColor}>{label}</CheckboxLabel>
          {description && (
            <Text fontSize="sm" color={descriptionColor} mt={1}>
              {description}
            </Text>
          )}
        </Box>
      </Flex>
    </CheckboxRoot>
  );
};

export default GenericCheckbox;
