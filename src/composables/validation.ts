import { propsFactory } from "@/util";
import { PropType } from "vue";
import { makeFocusProps } from "@/composables/focus";
import { useForm } from "@/composables/form";
import { FormField } from "@/modules/Form/FormField";

/**
 * # Validation Error
 *
 * Represents a single error message with a name identifier.
 */
export interface ValidationError {
    name: number | string;
    message: string;
}

/**
 * # Validation Result
 */
export type ValidationResult = string | true;
export type Validator<T = any> = (
    value: T,
) => ValidationResult | Promise<ValidationResult>;
export type Shaper<T = unknown> = (value: T) => T;
export type ValidateOnEvent = "blur" | "input" | "submit";
export type ModelSource = "auto" | "form" | "model";

/**
 * # Form Field Props
 */
export interface FormFieldProps {
    id?: string;
    disabled?: boolean;
    error?: boolean;
    errorMessages?: string[];
    focused?: boolean;
    name?: string;
    readonly?: boolean;
    shapers?: Shaper[];
    validators?: Validator[];
    modelValue?: any;
    modelSource?: ModelSource;
    validateOn?:
        | ValidateOnEvent
        | `${ValidateOnEvent} lazy`
        | `lazy ${ValidateOnEvent}`
        | "lazy";
    validationValue?: any;
}

/**
 * # Make Form Field Props
 */
export const makeFormFieldProps = propsFactory(
    {
        id: String,
        disabled: Boolean,
        error: Boolean,
        errorMessages: Array as PropType<FormFieldProps["errorMessages"]>,
        name: String,
        readonly: Boolean,
        shapers: {
            type: Array as PropType<FormFieldProps["shapers"]>,
            default: [],
        },
        validators: {
            type: Array as PropType<FormFieldProps["validators"]>,
            default: [],
        },
        modelValue: null,
        modelSource: {
            type: String as PropType<FormFieldProps["modelSource"]>,
            default: "auto",
        },
        validateOn: String as PropType<FormFieldProps["validateOn"]>,
        validationValue: null,

        ...makeFocusProps(),
    },
    "validation",
);

/**
 * # Use Form Field
 */
export function useFormField(
    props: FormFieldProps,
    group: FormField | undefined = undefined,
    transformIn: (modelValue: any) => any = (value: any) => value,
    transformOut: (modelValue: any) => any = (value: any) => value,
) {
    const form = useForm();
    return new FormField(form, props, group, transformIn, transformOut);
}
