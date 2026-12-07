$(document).ready(function () {
    $('.form_image_wrap').mousedown(function(event) {
		// если нажата правая кнопка мыши
		if (event.which === 3)  {
			$('.context-menu').css({
				// получаем координаты клика и делаем их координатами меню
				left: event.pageX+'px', 
				top: event.pageY-$(window).scrollTop()+'px' 
			}).show(100);
		}
		if (event.which != 3 && !$('.context-menu').is(event.target) && $('.context-menu').has(event.target).length === 0)  {
			// убираем наше контекстное меню со страницы
			setTimeout(() => {
				$('.context-menu').hide(100);
			}, 10);
		}
	});
	$('.context-menu').on('click', 'a', function (e) {
		e.preventDefault();
	});
	$('body').on('click', '.form_image_zoom .hide', function (e) {
		e.preventDefault();
		$('.form_image').toggleClass('hidden');
	});
	$('.form_image_value input, .form_image_group textarea').on('change', function (e) {
		e.preventDefault();
		$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
		$.ajax({
			type: "POST",
			url: "/local/ajax/change_image_value.php",
			data: {id: $(this).closest('.form_final').attr('data-id'), name: $(this).attr('name'), text: $(this).val()},
		}).done(function(hide) {
			if(hide.indexOf('Error') >= 0){
				console.log(hide);
				$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
				setTimeout(function() {
					$(".loader").remove();
				}, 600);
			} else {
				console.log(hide);
				$(".loader_wrap").html('<div class="loader_check"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" width="150px" height="150px"><path d="M 41.9375 8.625 C 41.273438 8.648438 40.664063 9 40.3125 9.5625 L 21.5 38.34375 L 9.3125 27.8125 C 8.789063 27.269531 8.003906 27.066406 7.28125 27.292969 C 6.5625 27.515625 6.027344 28.125 5.902344 28.867188 C 5.777344 29.613281 6.078125 30.363281 6.6875 30.8125 L 20.625 42.875 C 21.0625 43.246094 21.640625 43.410156 22.207031 43.328125 C 22.777344 43.242188 23.28125 42.917969 23.59375 42.4375 L 43.6875 11.75 C 44.117188 11.121094 44.152344 10.308594 43.78125 9.644531 C 43.410156 8.984375 42.695313 8.589844 41.9375 8.625 Z" fill="#3EBF8F"/></svg></div><div class="loader_text">Успешно!</div>');
				setTimeout(function() {
					$(".loader").remove();
				}, 600);
			}
		}).fail(function(data){
			$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
			setTimeout(function() {
				$(".loader").remove();
			}, 600);
		});
	});
	$('.form_image_zoom .plus').click(function (e) {
		e.preventDefault();
		let image = $('.form_image'),
		zoom = parseFloat(image.attr('data-zoom'));
		if(zoom < 2){
			zoom = zoom + 0.1;
			image.attr('data-zoom', zoom);
			image.css('transform', 'scale('+zoom+')');
		}
	});
	$('.form_image_zoom .minus').click(function (e) {
		e.preventDefault();
		let image = $('.form_image'),
		zoom = parseFloat(image.attr('data-zoom'));
		if(zoom > 1){
			zoom = zoom - 0.1;
			image.attr('data-zoom', zoom);
			image.css('transform', 'scale('+zoom+')');
		}
	});

	$('.form_image').selectable({
		cancel: 'img, input, textarea, a, .group_menu',
		delay: 100,
		stop: function() {
			$('.ui-selectable-helper').remove();
			var form_selected = false,
			ytop = 0,
			xleft = 0;
			$('.form_image_value.ui-selected', this).each(function() {
				form_selected = true;
				var ythis = $(this).position().top + $(this).outerHeight() + 15,
				xthis = parseInt($(this).css('left'));
				if(ythis > ytop) {
					ytop = ythis;
				}
				if(xleft > xthis || xleft == 0) {
					xleft = xthis;
				}
			});
			if(form_selected) {
				$('.group_menu').addClass('open').css({'top': ytop, 'left': xleft});
			}
		}
	});
	$('body').on('click', '.js_group', function (e) {
		e.preventDefault();
		var form_selected = false,
		ytop = 0,
		ybottom = 0,
		xleft = 0,
		xright = 0,
		width_group = 0,
		height_group = 0,
		name_group = [],
		value_group = '';
		$('.js_form_value.ui-selected').each(function() {
			form_selected = true;
			var ythis = $(this).position().top,
			left_this = parseInt($(this).css('left')),
			width_this = $(this).outerWidth(),
			right_this = left_this + width_this,
			height_this = $(this).outerHeight();
			name_group.push($(this).find('textarea').attr('name').replace('text', '').replace('group', ''));
			value_group = value_group + ' ' + $(this).find('textarea').val();
			if(ythis < ytop || ytop == 0) {
				ytop = ythis;
			}
			if(xleft > left_this || xleft == 0) {
				xleft = left_this;
			}
			if(xright < right_this || xright == 0) {
				xright = right_this;
			}
			if(ythis+height_this > ybottom) {
				ybottom = ythis+height_this;
				height_group = ybottom - ytop;
			}
			$(this).remove();
		});
		width_group = xright - xleft;
		$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
		$.ajax({
			type: "POST",
			url: "/local/ajax/group_image_value.php",
			data: {id: $(this).closest('.form_final').attr('data-id'), name: JSON.stringify(name_group)},
		}).done(function(hide) {
			if(hide.indexOf('Error') >= 0){
				console.log(hide);
				$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
				setTimeout(function() {
					$(".loader").remove();
				}, 600);
			} else {
				var minID = Math.min.apply(null, name_group),
				prevID = minID - 1,
				lastInput = true;
				while (prevID > 0) {
					if($('.js_form_value[data-num="'+prevID+'"]').length){
						$('.js_form_value[data-num="'+prevID+'"]').after('<div style="top: '+ytop+'px;left: '+xleft+'px;width: '+width_group+'px;height: '+height_group+'px;" data-num="'+minID+'" class="form_image_group js_form_value"><div><span class="name">'+hide+'</span><textarea name="group'+minID+'">'+value_group+'</textarea><a href="#" class="js_ungroup"><span class="text">Разгруппировать</span><span class="icon"></span></a></div></div>');
						prevID = 0;
						lastInput = false;
					} else {
						prevID--;
					}
				}
				if(lastInput == true){
					$('.form_image').append('<div style="top: '+ytop+'px;left: '+xleft+'px;width: '+width_group+'px;height: '+height_group+'px;" data-num="'+minID+'" class="form_image_group js_form_value"><div><span class="name">'+hide+'</span><textarea name="group'+minID+'">'+value_group+'</textarea><a href="#" class="js_ungroup"><span class="text">Разгруппировать</span><span class="icon"></span></a></div></div>');
				}
				$(".loader_wrap").html('<div class="loader_check"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" width="150px" height="150px"><path d="M 41.9375 8.625 C 41.273438 8.648438 40.664063 9 40.3125 9.5625 L 21.5 38.34375 L 9.3125 27.8125 C 8.789063 27.269531 8.003906 27.066406 7.28125 27.292969 C 6.5625 27.515625 6.027344 28.125 5.902344 28.867188 C 5.777344 29.613281 6.078125 30.363281 6.6875 30.8125 L 20.625 42.875 C 21.0625 43.246094 21.640625 43.410156 22.207031 43.328125 C 22.777344 43.242188 23.28125 42.917969 23.59375 42.4375 L 43.6875 11.75 C 44.117188 11.121094 44.152344 10.308594 43.78125 9.644531 C 43.410156 8.984375 42.695313 8.589844 41.9375 8.625 Z" fill="#3EBF8F"/></svg></div><div class="loader_text">Успешно!</div>');
				setTimeout(function() {
					$(".loader").remove();
				}, 600);
			}
		}).fail(function(data){
			$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
			setTimeout(function() {
				$(".loader").remove();
			}, 600);
		});
		$('.group_menu').removeClass('open').css({'top': 0, 'left': 0});
	});
	$('body').on('click', '.js_ungroup', function (e) {
		e.preventDefault();
		$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
		$.ajax({
			type: "POST",
			url: "/local/ajax/ungroup_image_value.php",
			data: {id: $(this).closest('.form_final').attr('data-id'), name: $(this).siblings('textarea').attr('name')},
		}).done(function(hide) {
			if(hide.indexOf('Error') >= 0){
				console.log(hide);
				$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
				setTimeout(function() {
					$(".loader").remove();
				}, 600);
			} else {
				$(".loader_wrap").html('<div class="loader_check"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" width="150px" height="150px"><path d="M 41.9375 8.625 C 41.273438 8.648438 40.664063 9 40.3125 9.5625 L 21.5 38.34375 L 9.3125 27.8125 C 8.789063 27.269531 8.003906 27.066406 7.28125 27.292969 C 6.5625 27.515625 6.027344 28.125 5.902344 28.867188 C 5.777344 29.613281 6.078125 30.363281 6.6875 30.8125 L 20.625 42.875 C 21.0625 43.246094 21.640625 43.410156 22.207031 43.328125 C 22.777344 43.242188 23.28125 42.917969 23.59375 42.4375 L 43.6875 11.75 C 44.117188 11.121094 44.152344 10.308594 43.78125 9.644531 C 43.410156 8.984375 42.695313 8.589844 41.9375 8.625 Z" fill="#3EBF8F"/></svg></div><div class="loader_text">Успешно!</div>');
				setTimeout(function() {
					location.reload(true);
				}, 600);
			}
		}).fail(function(data){
			$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
			setTimeout(function() {
				$(".loader").remove();
			}, 600);
		});
	});
	$('body').on('click', '.form_image > .form_image_value', function (e) {
		e.preventDefault();
		if (!event.ctrlKey) {
			var width = $(this).find('div').outerWidth() + 15,
			height = $(this).find('div').outerHeight() + 15,
			container = $(this).closest('.form_image').width() - $(this).position().left,
			container_height = $(this).closest('.form_image').height() - ($(this).position().top + $(this).outerHeight()) - 20;
			if(height >= container_height) {
				$(this).addClass('big');
			} else {
				$(this).removeClass('big');
			}
			if(width >= container) {
				$(this).addClass('right');
			} else {
				$(this).removeClass('right');
			}
			$('.form_image > .form_image_value').removeClass('ui-selected');

			if(!$(this).hasClass('open')){
				$(this).find('textarea').each(function(index) {
					auto_grow_fast(this);
				});
				$(this).addClass('open ui-selected');
			}
		} else {
			$(this).toggleClass('ui-selected');
			var form_selected = false,
			ytop = 0,
			xleft = 0;
			$('.form_image_value.ui-selected').each(function() {
				form_selected = true;
				var ythis = $(this).position().top + $(this).outerHeight() + 15,
				xthis = parseInt($(this).css('left'));
				if(ythis > ytop) {
					ytop = ythis;
				}
				if(xleft > xthis || xleft == 0) {
					xleft = xthis;
				}
			});
			if(form_selected) {
				$('.group_menu').addClass('open').css({'top': ytop, 'left': xleft});
			}
		}
	});
	$('body').on('click', '.form_image > .form_image_group', function (e) {
		e.preventDefault();
		var width = $(this).find('div').outerWidth() + 15,
		height = $(this).find('div').outerHeight() + 15,
		container = $(this).closest('.form_image').width() - $(this).position().left,
		container_height = $(this).closest('.form_image').height() - ($(this).position().top + $(this).outerHeight()) - 20;

		if(container_height < 200) {
			$(this).addClass('top');
		}
		if($(this).hasClass('top')) {
			container_height = $(this).position().top - 20;
			if(container_height > 400){
				container_height = 400;
			}
		}
		$(this).find('textarea').each(function(index) {
			height = height + auto_grow_val(this);
		});
		console.log(height);
		console.log(container_height);
		if(height >= container_height) {
			$(this).addClass('big');
		}
		if(width >= container) {
			$(this).addClass('right');
		} else {
			$(this).removeClass('right');
		}
		if(!$(this).hasClass('open')){
			$(this).addClass('open');
			$(this).find('textarea').each(function(index) {
				auto_grow(this);
			});
		}
    });
	$(document).mouseup( function(e){
		var context_menu = $('.context-menu');
		if (!context_menu.is(e.target) && context_menu.has(e.target).length === 0) {
			context_menu.hide(100);
		}
		var group_menu = $('.group_menu');
		if (!group_menu.is(e.target) && group_menu.has(e.target).length === 0) {
			group_menu.removeClass('open');
		}
		var form_input_selected = $('.form_image > .js_form_value.ui-selected');
		if (!group_menu.is(e.target) && group_menu.has(e.target).length === 0 
			&& !context_menu.is(e.target) && context_menu.has(e.target).length === 0
			&& !form_input_selected.is(e.target) && form_input_selected.has(e.target).length === 0) {
			if(event.button != 2){
				form_input_selected.removeClass('ui-selected');
			}
		}
		var form_input = $('.form_image > .form_image_value.open');
		if (!form_input.is(e.target) && form_input.has(e.target).length === 0) {
			form_input.removeClass('open');
			form_input.find('input').blur();
			form_input.find('textarea').blur().height('1px');
		}
		var form_group = $('.form_image > .form_image_group.open');
		if (!form_group.is(e.target) && form_group.has(e.target).length === 0) {
			form_group.removeClass('open');
			form_group.find('textarea').blur().height('1px');
		}
	});

	$('.drop_value_action').each(function(index) {
		var drag = $(this),
		drag_val = $(this).html(),
		input_drop = $(this).closest('.drop_wrapper').find('.droppable');
		$(this).draggable({
			revert: true,
			containment: '.form_border',
		});
		input_drop.on('change', function (e) {
			drag.draggable('enable');
			drag.removeClass('disabled');
		});
	});
	$('.drop_wrapper').find('.droppable').each(function(index) {
		input_drop = $(this);
		input_drop.droppable({
			accept: '.drop_value_action',
			drop: function( event, ui ) {
				$(this).val($(ui.draggable).html());
				$(ui.draggable).draggable('disable');
				$(ui.draggable).addClass('disabled');
			}
		});
	});

	/***FORMS***/
	$('body').on('click', '.js_period', function (e) {
		e.preventDefault();
		openModal('#periodModal');
		var months = ['янв', 'февр', 'март', 'апр', 'май', 'мая', 'июн', 'июл', 'авг', 'сент', 'окт', 'нояб', 'дек'],
		selected_month = 0;
		$('.js_form_value.ui-selected').each(function() {
			form_selected = true;
			var value_form = $(this).find('textarea').val().toLowerCase();
			if(selected_month > 0){
				return false;
			}
			$.each(months, function(inf, valf){
				if(value_form.indexOf(valf) >= 0){
					selected_month = inf + 1;
					return false;
				}
			})
		});
		$('#month').val(selected_month);
		$('#month').trigger('change');
	});
	$('#periodModal form').submit(function (e) {
		e.preventDefault();
		var month_val = $(this).find('#month').val();
		$.ajax({
			type: 'POST',
			url: "/local/ajax/periodChange.php",
			data: {id: $(this).closest('.modal-wrap').attr('data-id'), month: month_val},
		}).done(function(hide) {
			if(hide.indexOf('Error') >= 0){
				console.log(hide);
				$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
				$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
				setTimeout(function() {
					$(".loader").remove();
				}, 600);
			} else {
				$('html').removeClass('modal_overlay');
				$('.modal').fadeOut();
				$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
				$(".loader_wrap").html('<div class="loader_check"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" width="150px" height="150px"><path d="M 41.9375 8.625 C 41.273438 8.648438 40.664063 9 40.3125 9.5625 L 21.5 38.34375 L 9.3125 27.8125 C 8.789063 27.269531 8.003906 27.066406 7.28125 27.292969 C 6.5625 27.515625 6.027344 28.125 5.902344 28.867188 C 5.777344 29.613281 6.078125 30.363281 6.6875 30.8125 L 20.625 42.875 C 21.0625 43.246094 21.640625 43.410156 22.207031 43.328125 C 22.777344 43.242188 23.28125 42.917969 23.59375 42.4375 L 43.6875 11.75 C 44.117188 11.121094 44.152344 10.308594 43.78125 9.644531 C 43.410156 8.984375 42.695313 8.589844 41.9375 8.625 Z" fill="#3EBF8F"/></svg></div><div class="loader_text">Успешно!</div>');
				setTimeout(function() {
					$(".loader").remove();
				}, 600);
			}
		}).fail(function(data){
			$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
			$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
			setTimeout(function() {
				$(".loader").remove();
			}, 600);
		});
	});
	$('#metadataModal form').submit(function (e) {
		e.preventDefault();
		$.ajax({
			type: 'POST',
			url: "/local/ajax/metadataChange.php",
			data: $(this).serialize() + '&id='+$(this).closest('.modal-wrap').attr('data-id'),
		}).done(function(hide) {
			if(hide.indexOf('Error') >= 0){
				console.log(hide);
				$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
				$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
				setTimeout(function() {
					$(".loader").remove();
				}, 600);
			} else {
				if(hide.indexOf('Warning') >= 0){
					openModal('#messageModal');
				} else {
					$('html').removeClass('modal_overlay');
					$('.modal').fadeOut();
					$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
					$(".loader_wrap").html('<div class="loader_check"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" width="150px" height="150px"><path d="M 41.9375 8.625 C 41.273438 8.648438 40.664063 9 40.3125 9.5625 L 21.5 38.34375 L 9.3125 27.8125 C 8.789063 27.269531 8.003906 27.066406 7.28125 27.292969 C 6.5625 27.515625 6.027344 28.125 5.902344 28.867188 C 5.777344 29.613281 6.078125 30.363281 6.6875 30.8125 L 20.625 42.875 C 21.0625 43.246094 21.640625 43.410156 22.207031 43.328125 C 22.777344 43.242188 23.28125 42.917969 23.59375 42.4375 L 43.6875 11.75 C 44.117188 11.121094 44.152344 10.308594 43.78125 9.644531 C 43.410156 8.984375 42.695313 8.589844 41.9375 8.625 Z" fill="#3EBF8F"/></svg></div><div class="loader_text">Успешно!</div>');
					setTimeout(function() {
						$(".loader").remove();
					}, 600);
				}
			}
		}).fail(function(data){
			$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
			$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
			setTimeout(function() {
				$(".loader").remove();
			}, 600);
		});
	});
	$('body').on('click', '.js_metadata_submit', function (e) {
		e.preventDefault();
		$.ajax({
			type: 'POST',
			url: "/local/ajax/metadataChange.php",
			data: $('#metadataModal form').serialize() + '&warning=0,id='+$('#metadataModal form').closest('.modal-wrap').attr('data-id'),
		}).done(function(hide) {
			if(hide.indexOf('Error') >= 0){
				console.log(hide);
				$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
				$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
				setTimeout(function() {
					$(".loader").remove();
				}, 600);
			} else {
				$('html').removeClass('modal_overlay');
				$('.modal').fadeOut();
				$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
				$(".loader_wrap").html('<div class="loader_check"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" width="150px" height="150px"><path d="M 41.9375 8.625 C 41.273438 8.648438 40.664063 9 40.3125 9.5625 L 21.5 38.34375 L 9.3125 27.8125 C 8.789063 27.269531 8.003906 27.066406 7.28125 27.292969 C 6.5625 27.515625 6.027344 28.125 5.902344 28.867188 C 5.777344 29.613281 6.078125 30.363281 6.6875 30.8125 L 20.625 42.875 C 21.0625 43.246094 21.640625 43.410156 22.207031 43.328125 C 22.777344 43.242188 23.28125 42.917969 23.59375 42.4375 L 43.6875 11.75 C 44.117188 11.121094 44.152344 10.308594 43.78125 9.644531 C 43.410156 8.984375 42.695313 8.589844 41.9375 8.625 Z" fill="#3EBF8F"/></svg></div><div class="loader_text">Успешно!</div>');
				setTimeout(function() {
					$(".loader").remove();
				}, 600);
			}
		}).fail(function(data){
			$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
			$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
			setTimeout(function() {
				$(".loader").remove();
			}, 600);
		});
	});
	$('body').on('click', '.js_recording', function (e) {
		e.preventDefault();
		openModal('#recordingModal');
		var values_form = [];
		$('.js_form_value.ui-selected').each(function() {
			values_form.push($(this).find('textarea').val());
		});
		$('#recordingModal .drop_wrapper .drop_value').each(function(index) {
			$(this).find('span').html(values_form[index]);
		});
		$('.drop_value_action').each(function(index) {
			var drag = $(this),
			drag_val = $(this).html(),
			input_drop = $(this).closest('.drop_wrapper').find('.droppable');
			$(this).draggable({
				revert: true,
				containment: '.form_border',
			});
			if(!drag_val.length){
				drag.draggable('disable');
				drag.addClass('disabled');
			}	else {
				drag.draggable('enable');
				drag.removeClass('disabled');
			}
			input_drop.on('change', function (e) {
				drag.draggable('enable');
				drag.removeClass('disabled');
			});
		});
		$('.drop_wrapper').find('.droppable').each(function(index) {
			var input_drop = $(this);
			input_drop.droppable({
				accept: '.drop_value_action',
				drop: function( event, ui ) {
					$(this).val($(ui.draggable).html());
					$(ui.draggable).draggable('disable');
					$(ui.draggable).addClass('disabled');
				}
			});
		});
		$('#recordingModal .input input,#recordingModal .input textarea').each(function(index) {
			$(this).val('');
		});
	});
	$('#recordingModal form').submit(function (e) {
		e.preventDefault();
		var error_form = false;
		$('#recordingModal form input[type="text"], #recordingModal form textarea, #recordingModal form select').each(function(index) {
			if(!$(this).val()){
				error_form = true;
				$(this).closest('.input').addClass('error');
			} else {
				$(this).closest('.input').removeClass('error');
			}
		});
		if(!error_form){
			$.ajax({
				type: 'POST',
				url: "/local/ajax/recordingChange.php",
				data: $(this).serialize() + '&id='+$(this).closest('.modal-wrap').attr('data-id'),
			}).done(function(hide) {
				if(hide.indexOf('Error') >= 0){
					console.log(hide);
					$('#recordingModal form input[type="text"], #recordingModal form textarea, #recordingModal form select').each(function(index) {
						if(!$(this).val()){
							$(this).closest('.input').addClass('error');
						}
					});
					$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
					$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
					setTimeout(function() {
						$(".loader").remove();
					}, 600);
				} else {
					$('html').removeClass('modal_overlay');
					$('.modal').fadeOut();
					$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
					$(".loader_wrap").html('<div class="loader_check"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" width="150px" height="150px"><path d="M 41.9375 8.625 C 41.273438 8.648438 40.664063 9 40.3125 9.5625 L 21.5 38.34375 L 9.3125 27.8125 C 8.789063 27.269531 8.003906 27.066406 7.28125 27.292969 C 6.5625 27.515625 6.027344 28.125 5.902344 28.867188 C 5.777344 29.613281 6.078125 30.363281 6.6875 30.8125 L 20.625 42.875 C 21.0625 43.246094 21.640625 43.410156 22.207031 43.328125 C 22.777344 43.242188 23.28125 42.917969 23.59375 42.4375 L 43.6875 11.75 C 44.117188 11.121094 44.152344 10.308594 43.78125 9.644531 C 43.410156 8.984375 42.695313 8.589844 41.9375 8.625 Z" fill="#3EBF8F"/></svg></div><div class="loader_text">Успешно!</div>');
					setTimeout(function() {
						$(".loader").remove();
					}, 600);
				}
			}).fail(function(data){
				$("body").prepend('<div class="loader"><div class="loader_wrap"><div class="loader_icon"></div><div class="loader_text">Загрузка<span>...</span></div></div></div>');
				$(".loader_wrap").html('<div class="loader_error"><svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="150" height="150" viewBox="0 0 24 24"><path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z" fill="#FF0000"></path></svg></div><div class="loader_text">Ошибка!</div>');
				setTimeout(function() {
					$(".loader").remove();
				}, 600);
			});
		}
	});
});
$(window).on('scroll', function () {
	$('.context-menu').hide(100);
});

function auto_grow(textarea) {
	$(textarea).height(1);
	setTimeout(function() {
		$(textarea).height($(textarea).prop("scrollHeight") - 6);
	}, 100);
}
function auto_grow_fast(textarea) {
	$(textarea).height(1);
	setTimeout(function() {
		$(textarea).height($(textarea).prop("scrollHeight") - 6);
	}, 50);
}
function auto_grow_val(textarea) {
	var auto_height = $(textarea).prop("scrollHeight");
	return auto_height;
}