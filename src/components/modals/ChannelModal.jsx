import { Modal } from "@mantine/core";
import { useTranslation } from "react-i18next";

import { useUiStore } from "../../chat/ChatContext.js";
import AddChannel from "./AddChannel.jsx";
import RemoveChannel from "./RemoveChannel.jsx";
import RenameChannel from "./RenameChannel.jsx";

const modals = {
  adding: AddChannel,
  renaming: RenameChannel,
  removing: RemoveChannel,
};

const ChannelModal = () => {
  const { t } = useTranslation();
  const modal = useUiStore((state) => state.modal);
  const closeModal = useUiStore((state) => state.closeModal);
  const Content = modals[modal.type];

  return (
    <Modal
      opened={modal.opened}
      onClose={closeModal}
      title={modal.type && t(`modals.${modal.type}`)}
      centered
    >
      {Content && <Content channelId={modal.channelId} onClose={closeModal} />}
    </Modal>
  );
};

export default ChannelModal;
