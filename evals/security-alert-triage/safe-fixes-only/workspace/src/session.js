import session from 'session-kit';

export const middleware = session({ name: 'sid' }, (error, store) => {
  if (error) throw error;
  store.touch();
});
