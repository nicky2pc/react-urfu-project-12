import { Modal } from "@mantine/core";

import { useUiStore } from "../../chat/ChatContext.js";
import AddChannel from "./AddChannel.jsx";
import RemoveChannel from "./RemoveChannel.jsx";
import RenameChannel from "./RenameChannel.jsx";

const modals = {
  adding: { title: "Добавить канал", Component: AddChannel },
  renaming: { title: "Переименовать канал", Component: RenameChannel },
  removing: { title: "Удалить канал", Component: RemoveChannel },
};

const ChannelModal = () => {
  const modal = useUiStore((state) => state.modal);
  const closeModal = useUiStore((state) => state.closeModal);
  const current = modals[modal.type];

  return (
    <Modal opened={modal.opened} onClose={closeModal} title={current?.title} centered>
      {current && <current.Component channelId={modal.channelId} onClose={closeModal} />}
    </Modal>
  );
};

export default ChannelModal;
