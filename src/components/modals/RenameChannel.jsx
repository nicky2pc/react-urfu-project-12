import { useChannels, useChatApi } from "../../chat/ChatContext.js";
import ChannelNameForm from "./ChannelNameForm.jsx";

const RenameChannel = ({ channelId, onClose }) => {
  const { renameChannel } = useChatApi();
  const { data: channels } = useChannels();
  const channel = channels.find(({ id }) => id === channelId);

  const handleSubmit = async (name) => {
    await renameChannel(channelId, name);
    onClose();
  };

  return <ChannelNameForm initialName={channel?.name} onSubmit={handleSubmit} onCancel={onClose} />;
};

export default RenameChannel;
