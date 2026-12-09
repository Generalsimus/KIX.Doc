import "./style.scss";

export const Footer = () => {
    return <div class="footer-component flex items-center content-center direction-column" >

        <p>Released under the <a target="_blank" href="https://opensource.org/licenses/MIT">MIT License.</a> </p>
        <p>Copyright © 2020-{new Date().getFullYear()} <a target="_blank" href="https://www.linkedin.com/in/soso-tsertsvadze-795565204/">Soso Tsertsvadze</a></p>
    </div>
}