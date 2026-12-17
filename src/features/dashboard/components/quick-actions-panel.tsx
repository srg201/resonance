import Link from "next/link"
import { quickActions } from "../data/quick-actions"
import QuickActionCard from "./quick-action-card"

const QuickActionsPanel = () => {
  return (
    <div className="space-y-4">
        <h2 className="text-lg font-semibold">Quick Actions</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {quickActions.map(action => <QuickActionCard key={action.title} action={action} />)}
        </div>
    </div>
  )
}

export default QuickActionsPanel