import './style.css';
import { FloatingLabel, Form } from 'react-bootstrap';

export function TextInput({ type, value, onBlur, placeholder, disabled, min}) {
    return (
        <FloatingLabel controlId={placeholder} label={value.label}>
            <Form.Control min={min} disabled={disabled} type={type} value={value.value} isInvalid={!value.isValid} onChange={(e) => { value.setValue(e.target.value); }} onBlur={onBlur} placeholder={placeholder} />
        </FloatingLabel>
    );
}

export function TextAreaInput({ value, onBlur, placeholder, disabled, height }) {
    return (
        <FloatingLabel controlId={placeholder} label={value.label}>
            <Form.Control disabled={disabled} as="textarea" style={{ height: height + "px", whiteSpace: "pre-line" }} value={value.value} isInvalid={!value.isValid} onChange={(e) => { value.setValue(e.target.value); }} onBlur={onBlur} placeholder={placeholder} />
        </FloatingLabel>
    );
}

export function SelectInput({ label, selectedValue, setSelected, values, placeholder, disabled }) {
    return (
        <FloatingLabel controlId={placeholder} label={label}>
            <Form.Select disabled={disabled} onChange={(e) => setSelected(e.target.value)}>
                {!!values && values.length !== 0 && values.map((valueItem, index) => (
                    <option key={index} value={valueItem.value} selected={valueItem.value === selectedValue} disabled={valueItem.disabled}>
                        {valueItem.name}
                    </option>
                ))}
            </Form.Select>
        </FloatingLabel>
    )
}

export function SelectValidInput({ value, placeholder, disabled }) {
    return (
        <FloatingLabel disabled={disabled} controlId={placeholder} isInvalid={!value.isValid} label={value.label}>
            <Form.Select isInvalid={!value.isValid} onChange={(e) => value.setValue(e.target.value)}>
                {!!value.values && value.values.length !== 0 && value.values.map((valueItem, index) => (
                    <option key={index} value={valueItem.value} selected={valueItem.value === value.value} disabled={valueItem.disabled}>
                        {valueItem.name}
                    </option>
                ))}
            </Form.Select>
        </FloatingLabel>
    )
}

export function ImageInput({ value, placeholder, disabled }) {
    return (
        <FloatingLabel controlId={placeholder} label={value.label} isInvalid={!value.isValid}>
            <Form.Control isInvalid={!value.isValid} type="file" onChange={(e) => { value.setValue(e.target.files[0]) }} placeholder={placeholder} disabled={disabled} />
        </FloatingLabel>
    );
}