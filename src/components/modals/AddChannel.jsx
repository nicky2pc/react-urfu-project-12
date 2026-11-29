import { useChatApi, useUiStore } from "../../chat/ChatContext.js";
import { useNotifier } from "../../notifications/NotifierContext.js";
import ChannelNameForm from "./ChannelNameForm.jsx";

const AddChannel = ({ onClose }) => {
  const { addChannel } = useChatApi();
  const setCurrentChannel = useUiStore((state) => state.setCurrentChannel);
  const notifier = useNotifier();

  const handleSubmit = async (name) => {
    const channel = await addChannel(name);
    setCurrentChannel(channel.id);
    notifier.success("notifications.channelCreated");
    onClose();
  };

  return <ChannelNameForm onSubmit={handleSubmit} onCancel={onClose} />;
};

export default AddChannel;
