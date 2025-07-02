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
          <CheckboxControl
            border="2px solid #fbb6ce"
            borderRadius="md"
            _checked={{
              bg: "#fbb6ce",
              borderColor: "#fbb6ce",
              color: "white",
            }}
            _focus={{
              boxShadow: "none",
            }}
          >
            <CheckboxIndicator />
          </CheckboxControl>

          <CheckboxIndicator />
        </CheckboxControl>
        <Box>
          <CheckboxLabel>{label}</CheckboxLabel>
          {description && (
            <Text fontSize="sm" color="gray.600" mt={1}>
              {description}
            </Text>
          )}
        </Box>
      </Flex>
    </CheckboxRoot>
  );
};

export default GenericCheckbox;
