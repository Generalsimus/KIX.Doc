
import kix from "kix";
import "./style.scss";


interface Props {
    command: string;
}
export const CommandView = (props: Props) => {
    const onCopyCommand = () => {
        const InputTag: HTMLInputElement = kix(document.body, <input type="text" style="display: none" value={props.command} />)
        InputTag.select();
        InputTag.setSelectionRange(0, 99999);
        window.navigator.clipboard.writeText(InputTag.value);
        InputTag.remove();
    }
    return <div class="run-commands flex content-between items-center">
        <span>{props.command}</span>
        <svg onClick={onCopyCommand}  class="copy-icon" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.25 0.0166176C11.1836 0.0166176 4.82142 0 4.82142 0C3.68784 0 2.67858 1.03983 2.67858 2.14287L2.05929 2.15733C0.92625 2.15733 0 3.18267 0 4.28571V15C0 16.103 1.00929 17.1428 2.14287 17.1428H10.1786C11.3121 17.1428 12.3214 16.103 12.3214 15H12.8571C13.9907 15 15 13.9602 15 12.8572V4.29858L11.25 0.0166176ZM10.1786 16.0714H2.14287C1.58037 16.0714 1.07145 15.5459 1.07145 15V4.28571C1.07145 3.48858 1.72716 3.21429 2.67858 3.21429V12.8572C2.67858 13.9602 3.68784 15 4.82142 15C4.82142 15 10.6296 14.9941 11.2548 14.9941C11.2548 15.6445 10.8284 16.0714 10.1786 16.0714ZM11.25 11.2559H6.42858C6.13287 11.2559 5.89287 11.0164 5.89287 10.7207C5.89287 10.425 6.13287 10.1855 6.42858 10.1855H11.25C11.5457 10.1855 11.7857 10.425 11.7857 10.7207C11.7857 11.0164 11.5457 11.2559 11.25 11.2559ZM11.25 8.58H6.42858C6.13287 8.58 5.89287 8.34052 5.89287 8.04483C5.89287 7.74912 6.13287 7.50966 6.42858 7.50966H11.25C11.5457 7.50966 11.7857 7.74912 11.7857 8.04483C11.7857 8.34 11.5457 8.58 11.25 8.58ZM12.3214 4.28571C11.7509 4.28571 11.25 3.77091 11.25 3.21429C11.25 3.21429 11.25 2.12892 11.25 1.08804V1.08696L13.9286 4.28571H12.3214Z" fill="white" fill-opacity="0.9" />
        </svg>
    </div>
} 