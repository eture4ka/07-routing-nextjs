import css from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>Developer: Markiian</p>
          <p>
            Contact us: <a href="mailto:markijan07071984@gmail.com">markijan07071984@gmail.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
