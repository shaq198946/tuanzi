import { motion } from 'framer-motion'
import { Heart, Bone, Activity } from 'lucide-react'

interface UIOverlayProps {
    mood: number;
    hunger: number;
    onFeed: () => void;
    onPet: () => void;
}

export function UIOverlay({ mood, hunger, onFeed, onPet }: UIOverlayProps) {
    return (
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6">

            {/* 顶部状态栏 */}
            <div className="flex justify-between items-start">
                {/* 左侧信息卡片 */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-xl pointer-events-auto"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-orange-400 to-amber-300 flex items-center justify-center shadow-inner">
                            <span className="text-2xl">🐶</span>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-white mb-0.5">团子</h1>
                            <p className="text-xs text-white/70 flex items-center gap-1">
                                <Activity size={12} />
                                LV 1 · 活泼
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* 右侧进度条面板 */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-xl w-48 pointer-events-auto"
                >
                    {/* 饱食度 */}
                    <div className="mb-3">
                        <div className="flex justify-between text-xs text-white/80 mb-1 font-medium">
                            <span className="flex items-center gap-1"><Bone size={12} /> 饱食度</span>
                            <span>{hunger}%</span>
                        </div>
                        <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-orange-400 to-amber-500"
                                initial={{ width: 0 }}
                                animate={{ width: `${hunger}%` }}
                                transition={{ type: "spring", stiffness: 50 }}
                            />
                        </div>
                    </div>

                    {/* 心情 */}
                    <div>
                        <div className="flex justify-between text-xs text-white/80 mb-1 font-medium">
                            <span className="flex items-center gap-1"><Heart size={12} /> 心情</span>
                            <span>{mood}%</span>
                        </div>
                        <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-pink-400 to-rose-500"
                                initial={{ width: 0 }}
                                animate={{ width: `${mood}%` }}
                                transition={{ type: "spring", stiffness: 50 }}
                            />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* 底部操作栏 */}
            <div className="flex justify-center pb-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white/10 backdrop-blur-md border border-white/20 p-2 rounded-3xl flex gap-3 shadow-2xl pointer-events-auto"
                >
                    <button
                        onClick={onPet}
                        className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 active:bg-white/30 rounded-2xl text-white font-medium transition-all group"
                    >
                        <Heart className="group-hover:scale-110 transition-transform text-pink-400" size={20} />
                        摸摸
                    </button>

                    <button
                        onClick={onFeed}
                        className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 active:bg-white/30 rounded-2xl text-white font-medium transition-all group"
                    >
                        <Bone className="group-hover:scale-110 transition-transform text-amber-400" size={20} />
                        喂食
                    </button>
                </motion.div>
            </div>

        </div>
    )
}
