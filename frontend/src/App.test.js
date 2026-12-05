import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Main from './pages/Main';
import SignupComplete from './pages/SignupComplete';

// SignupComplete imports the API client, but these navigation checks make no requests.
jest.mock('./axios.js', () => ({}));

test('the main call to action opens customer selection', async () => {
  render(
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/upload/customer" element={<h1>고객 선택</h1>} />
      </Routes>
    </MemoryRouter>
  );
  await act(async () => {
    await userEvent.click(screen.getByRole('button', { name: '상담 업로드하기' }));
  });
  expect(screen.getByRole('heading', { name: '고객 선택' })).toBeInTheDocument();
});

test('the signup completion page survives a direct visit without navigation state', () => {
  render(
    <MemoryRouter initialEntries={['/complete']}>
      <SignupComplete />
    </MemoryRouter>
  );
  expect(screen.getByText('회원')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '서비스 이용하기' })).toBeInTheDocument();
});
