import { previewAdapter } from './adapter';

test('preview returns a conversation without a backend', async () => {
  const response = await previewAdapter({ method: 'get', url: '/check/1' });
  expect(response.data.data.messages.length).toBeGreaterThan(0);
  expect(response.data.data.customer_name).toBe('샘플 고객');
});

test('preview rejects mutations rather than pretending to save them', async () => {
  await expect(previewAdapter({ method: 'put', url: '/info/1' }))
    .rejects.toMatchObject({ response: { status: 503 } });
});

test.each(['production', 'test'])('preview remains disabled in %s even when requested', (environment) => {
  const originalEnvironment = process.env.NODE_ENV;
  const originalFlag = process.env.REACT_APP_PREVIEW_MODE;
  try {
    process.env.NODE_ENV = environment;
    process.env.REACT_APP_PREVIEW_MODE = 'true';
    jest.isolateModules(() => {
      expect(require('./config').previewMode).toBe(false);
    });
  } finally {
    process.env.NODE_ENV = originalEnvironment;
    if (originalFlag === undefined) delete process.env.REACT_APP_PREVIEW_MODE;
    else process.env.REACT_APP_PREVIEW_MODE = originalFlag;
  }
});
