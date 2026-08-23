import InteractiveWorkspace from './InteractiveWorkspace';

export default async function WorkspaceSlot() {
  await new Promise((resolve) => setTimeout(resolve, 800));

  return <InteractiveWorkspace />;
}