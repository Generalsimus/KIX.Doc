import "./style.scss"
import ArrowSVG from "../../icons/Arrow.svg.jsx"

interface Option<V> {
    label: any,
    value: V,
}
export const DropDownSmallInput = <V extends unknown>(props: {
    value: V,
    options: Option<V>[]
    onChange: (value: Option<V>) => void
}) => {
    let dropMenuIsActive = false

    const getValue = (currentValue: V) => {
        return props.options.find(({ value }) => value === currentValue)?.label;
    }
    const toggleDrop = () => {
        dropMenuIsActive = !dropMenuIsActive;
    }
    const closeDropMenu = () => {
        dropMenuIsActive = false
    }
    return <div class="dropdown-small-input flex items-center content-center" tabindex="0" onBlur={closeDropMenu}>

        <div class="value" onClick={toggleDrop}>{getValue(props.value)}</div>
        {dropMenuIsActive &&
            <div class="list flex direction-column content-center">
                {props.options.map((option) => {
                    return <dov onClick={() => {
                        props.onChange(option);
                        closeDropMenu()
                    }}>{option.label}</dov>
                })}
            </div>}

        <div class="flex items-center" onClick={toggleDrop}>
            {ArrowSVG}
        </div>
    </div >
}
