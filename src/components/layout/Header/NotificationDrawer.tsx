import { FaBell, FaTrash, FaTrophy, FaTimesCircle, FaInfoCircle } from "react-icons/fa";
import { Drawer } from "vaul";
import { useAppSelector, useAppDispatch } from "@/hooks/store";
import { markAllAsRead, clearNotifications } from "@/stores/slices/notificationSlice";
import { cn } from "@/utils/cn";

export const NotificationDrawer = () => {
  const dispatch = useAppDispatch();
  const { items: notifications, unreadCount } = useAppSelector((state) => state.notifications);

  const getIcon = (type: string) => {
    switch (type) {
      case "WIN":
        return <FaTrophy className="text-emerald-400" />;
      case "LOSE":
        return <FaTimesCircle className="text-rose-400" />;
      default:
        return <FaInfoCircle className="text-indigo-400" />;
    }
  };

  return (
    <Drawer.Root 
      direction="right" 
      onOpenChange={(open) => {
        if (open && unreadCount > 0) dispatch(markAllAsRead());
      }}
    >
      <Drawer.Trigger asChild>
        <button 
          className={cn(
            "relative p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-slate-800 cursor-pointer outline-none"
          )}
          aria-label="Open notifications"
        >
          <FaBell size={18} />
          {unreadCount > 0 && (
            <span className={cn(
              "absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-dark-main shadow-[0_0_8px_rgba(244,63,94,0.6)]"
            )} />
          )}
        </button>
      </Drawer.Trigger>
      
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]" />
        <Drawer.Content className="bg-dark-card border-l border-slate-800 flex flex-col w-full max-w-[400px] h-full fixed bottom-0 right-0 z-[101] outline-none">
          <Drawer.Description className="sr-only">
            List of your recent betting results and market notifications.
          </Drawer.Description>
          
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <Drawer.Title className="font-bold text-xl text-white">Notifications</Drawer.Title>
            <button 
              onClick={() => dispatch(clearNotifications())}
              className={cn(
                "p-2.5 text-slate-400 hover:text-rose-400 transition-all rounded-full hover:bg-slate-800/50"
              )}
              title="Clear All"
            >
              <FaTrash size={16} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar">
            {notifications.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-2 opacity-50">
                <FaBell size={48} className="mb-2" />
                <p className="text-lg font-medium">No notifications yet</p>
                <p className="text-sm">We'll notify you when your rounds settle.</p>
              </div>
            ) : (
              notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  className={cn(
                    "p-4 rounded-2xl border transition-all duration-300 flex gap-4 items-start group",
                    notif.read 
                      ? 'bg-slate-900/30 border-slate-800/40 hover:bg-slate-900/50' 
                      : 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800/60 shadow-[0_4px_12px_rgba(0,0,0,0.1)]'
                  )}
                >
                  <div className="mt-1 bg-slate-900/80 p-2.5 rounded-xl border border-slate-700/50 group-hover:scale-110 transition-transform">
                    {getIcon(notif.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={cn(
                      "text-sm font-bold truncate",
                      notif.type === 'WIN' ? 'text-emerald-400' : notif.type === 'LOSE' ? 'text-rose-400' : 'text-white'
                    )}>
                      {notif.title}
                    </h4>
                    <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">{notif.message}</p>
                    <div className="flex items-center gap-2 mt-3 text-[11px] font-medium text-slate-500">
                      <span>{new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                      <span>{new Date(notif.timestamp).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
};
