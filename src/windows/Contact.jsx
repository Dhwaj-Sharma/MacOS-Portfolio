import { WindowControls } from "#components";
import { socials } from "#constants";
import windowWrapper from "#hoc/windowWrapper";

const Contact = () => {
    return (
        <div className="flex h-full flex-col">
            <div className="window-header shrink-0">
                <WindowControls target="contact" />
                <h2>Contact Me</h2>
            </div>

            <div className="win-body">
                <div className="win-panel flex-1" data-glass-reflection>
                    <div className="glass-rim" aria-hidden="true" />

                    <div className="min-h-0 flex-1 overflow-y-auto p-5 space-y-5">
                        <img
                            src="/images/Dhwaj.webp"
                            alt="Dhwaj Sharma"
                            className="w-20 rounded-full"
                        />

                        <h3>Let’s connect 👋</h3>
                        <p>
                            I’m based in Bhopal, India. Want to talk about a
                            role, a project you’re planning, or how I built
                            something you saw here? I’d love to hear from you.
                        </p>
                        <p>
                            ✉️{" "}
                            <a href="mailto:dhwajsharma2204@gmail.com">
                                dhwajsharma2204@gmail.com
                            </a>
                        </p>

                        <ul>
                            {socials.map(({ id, bg, link, icon, text }) => (
                                <li key={id} style={{ backgroundColor: bg }}>
                                    <a
                                        href={link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title={text}
                                    >
                                        <img
                                            src={icon}
                                            alt={text}
                                            className="size-5"
                                        />
                                        <p>{text}</p>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ContactWindow = windowWrapper(Contact, "contact");

export default ContactWindow;
