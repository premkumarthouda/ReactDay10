import './index.css'

const TabItem = props => {
  const {tabDetails, updateActiveTabId, isActive} = props
  const {displayText, tabId} = tabDetails
  const onClickUpdate = () => {
    updateActiveTabId(tabId)
  }
  const activeTabClass = isActive ? 'active-tab-btn' : ''
  return (
    <li className="tab-item-container ">
      <button
        type="button"
        className={`tab-btn ${activeTabClass}`}
        onClick={onClickUpdate}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
