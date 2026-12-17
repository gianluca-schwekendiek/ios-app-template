import { render, screen, userEvent } from '@testing-library/react-native';
import { Alert } from 'react-native';

import { MAX_TITLE_LENGTH } from '@/utils/tasks';

import { TaskForm } from './task-form';

it('sendet erst ab, wenn ein Titel eingegeben ist', async () => {
  const onSubmit = jest.fn();
  const user = userEvent.setup();
  await render(<TaskForm submitLabel="Hinzufügen" onSubmit={onSubmit} />);
  const submit = screen.getByRole('button', { name: 'Hinzufügen' });

  expect(submit).toBeDisabled();
  await user.press(submit);
  expect(onSubmit).not.toHaveBeenCalled();

  await user.type(screen.getByLabelText('Titel'), 'Milch kaufen');
  await user.press(submit);
  expect(onSubmit).toHaveBeenCalledWith('Milch kaufen');
});

it('meldet zu lange Titel', async () => {
  await render(
    <TaskForm
      initialTitle={'x'.repeat(MAX_TITLE_LENGTH + 1)}
      submitLabel="Sichern"
      onSubmit={jest.fn()}
    />
  );

  expect(screen.getByRole('alert')).toHaveTextContent(`Höchstens ${MAX_TITLE_LENGTH} Zeichen`);
  expect(screen.getByRole('button', { name: 'Sichern' })).toBeDisabled();
});

it('löscht erst nach Bestätigung', async () => {
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  const onDelete = jest.fn();
  await render(
    <TaskForm initialTitle="Alt" submitLabel="Sichern" onSubmit={jest.fn()} onDelete={onDelete} />
  );

  await userEvent.setup().press(screen.getByRole('button', { name: 'Aufgabe löschen' }));
  expect(onDelete).not.toHaveBeenCalled();

  const buttons = alert.mock.calls[0][2]!;
  buttons.find(({ style }) => style === 'destructive')!.onPress!();
  expect(onDelete).toHaveBeenCalledTimes(1);
});
