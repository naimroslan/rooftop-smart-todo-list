export type DropdownOption = {
  value: string | number;
  label: string;
};

export type DropdownProps = {
  options: DropdownOption[];
  value: string | number | null;
  onChange: (value: string | number) => void;
  placeholder?: string;
  trigger?: (props: {
    open: boolean;
    selectedLabel: string | null;
  }) => React.ReactNode;
  align?: "left" | "right";
  triggerClassName?: string;
  panelMinWidth?: string;
  modal?: boolean;
  showActive?: boolean;
};
