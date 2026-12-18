"use client";

import { useSelector } from "@tanstack/react-form";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { useTypedAppFormContext } from "@/hooks/use-app-form";
import { sliders } from "../data/sliders";
import { ttsFormOptions } from "./text-to-speech-form";


export function SettingsPanelSettings () {
    const form = useTypedAppFormContext(ttsFormOptions)
    const isSubmitting = useSelector(form.store, (s) => s.isSubmitting)


    return (
        <>
            <div className="border-b border-dashed p-4">
                <p className="text-sm text-muted-foreground">
                    Voice selector coming soon...
                </p>
            </div>


            <div className="p-4 flex-1">
                <h3 className="mb-5 text-sm font-medium">Voice adjustments</h3>
                <FieldGroup className="gap-8">
                    {sliders.map((slider) => (
                        <form.Field key={slider.id} name={slider.id}>
                            {(field) => (
                                <Field>
                                    <div className="flex items-center justify-between">
                                        <FieldLabel htmlFor={slider.id}>{slider.label}</FieldLabel>
                                        <span className="text-xs text-muted-foreground tabular-nums">
                                            {field.state.value}
                                        </span>
                                    </div>
                                    <Slider
                                        id={slider.id}
                                        value={[field.state.value]}
                                        onValueChange={(value) =>
                                            field.handleChange(Array.isArray(value) ? value[0] : value)
                                        }
                                        min={slider.min}
                                        max={slider.max}
                                        step={slider.step}
                                        disabled={isSubmitting}
                                        className={'**:data-[slot=slider-thumb]:size-3 **:data-[slot=slider-thumb]:bg-foreground **:data-[slot=slider-track]:h-1'}
                                    />
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                        <span>{slider.leftLabel}</span>
                                        <span>{slider.rightLabel}</span>
                                    </div>
                                </Field>
                            )}
                        </form.Field>
                    ))}
                </FieldGroup>
            </div>
        </>
    )
}