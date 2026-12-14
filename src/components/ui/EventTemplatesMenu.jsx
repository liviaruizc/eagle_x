//import { useState } from "react";
import Button from "./Button.jsx";
export default function EventTemplatesMenu({
    onClose,
    presetTemplates,
    onTemplateChosen,
}) {
    function templateChosen(event, presetTemplate) {
        console.log(presetTemplate);
        onTemplateChosen(presetTemplate);
        return;
    }

    return (
        <div
            style={{
                textAlign: "center",
                position: "fixed",
                maxWidth: "30%",
                borderRadius: 20,
                top: 125,
                left: 0,
                right: 0,
                maxHeight: "75%",
                overflowY: "scroll",
                backgroundColor: "rgb(255, 255, 255)",
                borderColor: "rgba(138, 138, 138, 0.74)",
                borderWidth: 1,
            }}
            className="mx-auto p-6  shadow-md "
        >
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-[#004785]">
                    Choose a Template
                </h1>
                <p className="text-[#55616D] mt-1 text-sm">
                    Template details can be adjusted after selection.
                </p>
            </div>

            <p className="mb-2 text-sm text-gray-700">Preset Templates</p>
            <div className="grid gap-2">
                {presetTemplates.map((presetTemplate) => (
                    <label
                        className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md"
                        key={presetTemplate.event_id}
                    >
                        <input
                            style={{ float: "Left" }}
                            type="radio"
                            name="templateSelector"
                            className="mr-2"
                            value={presetTemplate.eventName}
                            onChange={(e) => {
                                templateChosen(e, presetTemplate);
                            }}
                        />
                        <h3
                            style={{
                                float: "Left",
                                fontWeight: "bold",
                                color: "#2b5344",
                            }}
                        >
                            {presetTemplate.eventName}
                        </h3>
                        <p style={{ float: "Left", whiteSpace: "pre-line" }}>
                            {"\n"}
                            {presetTemplate.eventDescription}
                        </p>
                    </label>
                ))}
            </div>

            <div>
                <Button variant="primary" onClick={onClose} className="mx-auto">
                    Done
                </Button>
            </div>
        </div>
    );
}
