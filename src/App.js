//类组件的组件通信
//概念：类组件和Hooks编写的组件通信的思想上完全一致

//1.父传子：通过prop绑定数据
//2.子传父：通过prop绑定父组件中的函数，子组件调用
//3.兄弟通信：状态提升，通过父组件做桥接

import {Component} from "react"

//子组件
class Son extends Component{
  render(){
    //使用this.props.msg
    return (
      <>
      <div>
      我是子组件
      {this.props.msg}
      </div>
      <button onClick={()=>this.props.onGetMsg('我是son组件中的数据')}>sendMsgToParent</button> 
      </>
    )
    
  }
}

//父组件
class Parent extends Component{
  state={
    msg:'this is parent msg'
  }

  getSonMsg=(sonMsg)=>{
    console.log(sonMsg)
  }
  render(){
    return (
    <div>
      我是父组件
      <Son msg={this.state.msg} onGetSonMsg={this.getSonMsg}/>
      </div>
    )
    }
}

function App(){
  return(
    <>
    <Parent/>
    </>
  )
}

export default App