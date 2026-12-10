import { useEffect } from 'react';
import { Landing } from './screens/Landing';
import { Practice } from './screens/Practice';
import { usePath } from './router';

const ROUTES: Record<string, { title: string; view: () => React.JSX.Element }> = {
  '/': { title: 'Maestro · Tự học piano, từng chương một', view: Landing },
  '/doc-not': { title: 'Đọc nốt · Maestro', view: Practice },
};

export function App() {
  const path = usePath();
  const route = ROUTES[path.replace(/\/+$/, '') || '/'] ?? ROUTES['/'];
  useEffect(() => {
    document.title = route.title;
  }, [route]);
  const View = route.view;
  return <View />;
}
