import { useState } from 'react';
import { ThemeSwitcher } from '../../features/ThemeSwitcher/ui/ThemeSwitcher';
import { Modal } from '../../shared/ui/Modal/Modal';
import { Button } from '../../shared/ui/Button/Button';
import styles from './Header.module.css';

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <h1 className={styles.title}>📝 Posts App</h1>
          <div className={styles.actions}>
            <Button 
              variant="outline" 
              onClick={() => setIsModalOpen(true)}
            >
              ℹ️ О проекте
            </Button>
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="О проекте"
      >
        <p>
          Это демонстрационное приложение для просмотра постов и комментариев,
          построенное с использованием:
        </p>
        <ul>
          <li>React + TypeScript</li>
          <li>Vite</li>
          <li>Redux Toolkit + RTK Query</li>
          <li>CSS Modules</li>
        </ul>
        <p>
          Данные загружаются с публичного API{' '}
          <strong>JSONPlaceholder</strong>.
        </p>
        <p>
          Реализовано переключение тем, модальные окна и передача данных
          через props.
        </p>
      </Modal>
    </>
  );
};

export default Header;