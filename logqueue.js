

var Logger = {};
Logger.isShared = 0;
Logger.logQueue = [];
Logger.window = null;
Logger.logMutex = threads.lock();
// 初始化日志悬浮窗
Logger.init = function () {
    // 获取屏幕宽度和高度   
    var screenWidth = device.height;
    var screenHeight = device.width;
    // 计算日志窗口的宽度和高度   
    var windowWidth = 600; // 设置日志窗口的宽度   
    var windowHeight = 600; // 设置日志窗口的高度  
    // 设置日志窗口的位置（右下角）   
    var x = screenWidth - windowWidth;
    var y = screenHeight - windowHeight;
    Logger.window = floaty.rawWindow(
        <frame gravity="top|left" bg="#80000000">
            <ScrollView id="scrollView" w="match_parent" h="match_parent" clickable="false">
                <text id="log" textSize="14sp" textColor="#FF0000" />
            </ScrollView>
        </frame>);
    // 设置位置   
    this.window.setPosition(x, y - 100);
    this.window.setSize(windowWidth, windowHeight);
    this.window.setTouchable(false);
    // 设置滚动条是否可见   
    Logger.window.scrollView.setVerticalScrollBarEnabled(true);
    Logger.window.scrollView.setOnTouchListener(function (view, event) {
        return true; // 返回 true 表示不消耗触摸事件，使其穿透到下面的界面 
    });
}

// 添加日志消息到队列
Logger.addToQueue = function (message) {
    Logger.logMutex.lock();
    Logger.logQueue.push(message);
    log("Logger.addToQueue" + message)
    Logger.logMutex.unlock();
}

// 定时从队列中读取消息并更新UI
Logger.updateUI = function () {
    setInterval(() => {
        if (Logger.logQueue.length > 0) {
            Logger.logMutex.lock();
            var message = Logger.logQueue.shift();
            Logger.logMutex.unlock();
            Logger.updateLog(message);
        }
    }, 1000); // 每秒更新一次UI，可以根据需要调整更新频率
}

// 更新日志信息
Logger.updateLog = function (message) {
    log("进入到updateLog方法:" + message);
    log("Logger.window == null" + Logger.window == null);
    if (Logger.window) {
        ui.run(() => {
            log("进入到ui.run方法:" + message);
            var textView = Logger.window.log;
            var text = message.text || "";
            var color = message.color || "#FF0000"; // 默认颜色为红色           
            var spannable = new android.text.SpannableString(text);
            spannable.setSpan(new android.text.style.ForegroundColorSpan(android.graphics.Color.parseColor(color)), 0, text.length, android.text.Spannable.SPAN_INCLUSIVE_INCLUSIVE);
            textView.append(spannable);
            textView.append("\n");
            Logger.scrollToBottom(); // 滚动到底部       
        });
    }
}

// 输出日志信息
Logger.log = function (message) {
    // 初始化互斥锁
    //this.logMutex.lock(); 
    console.log(message);  // 同时在控制台输出日志   
    Logger.addToQueue({
        text: message, color: "#FFFFFF"
    });    // 添加日志消息到队列
    // this.updateLog({ text: message, color: "#FFFFFF" });  // 更新悬浮窗中的日志为白色         
    // 解锁        
    //this.logMutex.unlock();
}

// 输出红色日志
Logger.redlog = function (message) {
    //this.logMutex.lock();  
    console.log(message);  // 同时在控制台输出日志    
    // this.updateLog({ text: message, color: "#FF0000" });  // 更新悬浮窗中的日志为红色  
    Logger.addToQueue({ text: message, color: "#FF0000" });  // 添加日志消息到队列   
    //this.logMutex.unlock();
},
    // 输出绿色日志
    Logger.greenlog = function (message) {
        // this.logMutex.lock();      
        console.log(message);  // 同时在控制台输出日志 
        //this.updateLog({ text: message, color: "#00FF00" });  // 更新悬浮窗中的日志为绿色   
        Logger.addToQueue({ text: message, color: "#00FF00" });  // 添加日志消息到队列  
        // this.logMutex.unlock();
    },

    // 输出蓝色日志
    Logger.bluelog = function (message) {
        //this.logMutex.lock();   
        console.log(message);  // 同时在控制台输出日志 
        //this.updateLog({ text: message, color: "#0000FF" });  // 更新悬浮窗中的日志为蓝色  
        Logger.addToQueue({ text: message, color: "#0000FF" });  // 添加日志消息到队列  
        // this.logMutex.unlock();
    },
    // 输出橙色日志
    Logger.orangelog = function (message) {
        // this.logMutex.lock();   
        console.log(message);  // 同时在控制台输出日志   
        //this.updateLog({ text: message, color: "#FFA500" });  // 更新悬浮窗中的日志为橙色 
        Logger.addToQueue({ text: message, color: "#FFA500" });  // 添加日志消息到队列 
        // this.logMutex.unlock();
    },
    // 输出紫色日志
    Logger.purplelog = function (message) {
        // this.logMutex.lock();  
        console.log(message);  // 同时在控制台输出日志 
        //this.updateLog({ text: message, color: "#800080" });  // 更新悬浮窗中的日志为紫色   
        Logger.addToQueue({ text: message, color: "#800080" });  // 添加日志消息到队列   
        // this.logMutex.unlock();
    },
    // 滚动到底部的函数
    Logger.scrollToBottom = function () {
        var scrollView = Logger.window.scrollView;
        if (scrollView) {
            ui.post(function () {
                scrollView.fullScroll(android.view.View.FOCUS_DOWN);
            });
        }
    }

//Logger.init()
var logval = setInterval(() => {
    // Logger.log("测试")
    // Logger.redlog("测试")  
    // Logger.bluelog("测试")
}, 500);

module.exports = Logger;

