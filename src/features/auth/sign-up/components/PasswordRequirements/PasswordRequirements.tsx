import { Check, X } from "lucide-react-native";
import { Text, View } from "react-native";

type Requirement = {
  label: string;
  isValid: boolean;
};

type PasswordRequirementsProps = {
  requirements: Requirement[];
};

export function PasswordRequirements({
  requirements,
}: PasswordRequirementsProps) {
  return (
    <View className="mt-4 gap-2">
      {requirements.map((req) => (
        <View
          key={req.label}
          className={`flex-row items-center gap-2 ${req.isValid ? "opacity-100" : "opacity-60"}`}
        >
          {req.isValid ? (
            <Check size={16} color="#22C55E" />
          ) : (
            <X size={16} color="#908F90" />
          )}
          <Text
            className={`text-sm ${req.isValid ? "text-textSuccess" : "text-textTertinary"}`}
          >
            {req.label}
          </Text>
        </View>
      ))}
    </View>
  );
}
