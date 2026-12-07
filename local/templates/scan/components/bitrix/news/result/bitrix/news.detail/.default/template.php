<?if(!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED!==true)die();
/** @var array $arParams */
/** @var array $arResult */
/** @global CMain $APPLICATION */
/** @global CUser $USER */
/** @global CDatabase $DB */
/** @var CBitrixComponentTemplate $this */
/** @var string $templateName */
/** @var string $templateFile */
/** @var string $templateFolder */
/** @var string $componentPath */
/** @var CBitrixComponent $component */
$this->setFrameMode(true);

if(!empty($arResult["DETAIL_TEXT"])){
	$arForm = $arResult["DETAIL_TEXT"];
} else {
	$arForm = $arResult["PREVIEW_TEXT"];
}
$arForm = json_decode($arForm, true) ?? [];
$vidSearch = $arResult["PROPERTIES"]["VID"]["VALUE_XML_ID"];
$godSearch = false;
$typeSearch = false;
?>
<div class="form_final" data-id="<?=$arResult["ID"]?>">
	<div class="form_image_wrap" oncontextmenu="return false">
		<div class="context-menu">
			<ul>
				<li><a href="#" data-name="Метаданные" data-modal="#metadataModal">Метаданные</a></li>
				<li class="parent">
					<a href="#" data-name="Данные">
						<span>Данные</span>
						<svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M1 11L6 6L1 1" stroke="#999DAC" stroke-linecap="round" stroke-linejoin="round" />
						</svg>
					</a>
					<ul>
						<li><a href="#" class="js_period" data-name="Период">Период</a></li>
						<li><a href="#" class="js_recording" data-name="Запись события">Запись события</a></li>
					</ul>
				</li>
			</ul>
		</div>
		<div class="form_image"<?/* style="width:<?=$arResult["ARCHIVES_FILE"]["WIDTH"]?>px;height:<?=$arResult["ARCHIVES_FILE"]["HEIGHT"]?>px;"*/?> data-zoom="1" data-zoom-x="0" data-zoom-y="0">
			<img src="<?=$arResult["ARCHIVES_FILE"]["SRC"]?>"<?/* width="<?=$arResult["ARCHIVES_FILE"]["WIDTH"]?>" height="<?=$arResult["ARCHIVES_FILE"]["HEIGHT"]?>"*/?> alt="" />
			<?foreach($arForm as $key => $value):
				$valueSearch = mb_strtolower($value['text']);
				if (str_contains($valueSearch, 'метр') >= 0) {
					$vidSearch = "МК";
				}
				if (preg_match('/\d+\d+\d+\d+/', $valueSearch, $arGod)) {
					$godSearch = $arGod[0];
				}
				if (str_contains($valueSearch, 'род') >= 0) {
					$typeSearch = "B";
				} else if (str_contains($valueSearch, 'брак') >= 0) {
					$typeSearch = "M";
				} else if (str_contains($valueSearch, 'умер') >= 0) {
					$typeSearch = "D";
				}
				if($value['group'] == 'true'):?>
					<div style="top: <?=($value['y']/$arResult["ARCHIVES_FILE"]["HEIGHT"])*100?>%;left: <?=($value['x']/$arResult["ARCHIVES_FILE"]["WIDTH"])*100?>%;width: <?=($value['w']/$arResult["ARCHIVES_FILE"]["WIDTH"])*100?>%;height: <?=($value['h']/$arResult["ARCHIVES_FILE"]["HEIGHT"])*100?>%;" data-num="<?=$key?>" class="form_image_group js_form_value">
						<div>
							<span class="name">Параграф №<?echo str_replace("group", "", $value['name']);?></span>
							<textarea name="<?=$value['name']?>"><?=$value['text']?></textarea>
							<a href="#" class="js_ungroup"><span class="text">Разгруппировать</span><span class="icon"></span></a>
						</div>
					</div>
				<?else:?>
					<div style="top: <?=($value['y']/$arResult["ARCHIVES_FILE"]["HEIGHT"])*100?>%;left: <?=($value['x']/$arResult["ARCHIVES_FILE"]["WIDTH"])*100?>%;width: <?=($value['w']/$arResult["ARCHIVES_FILE"]["WIDTH"])*100?>%;height: <?=($value['h']/$arResult["ARCHIVES_FILE"]["HEIGHT"])*100?>%;" data-num="<?=$key?>" class="form_image_value js_form_value">
						<div>
							<textarea name="text<?=$key?>"><?=$value['text']?></textarea>
							<?/*<input type="text" name="text<?=$key?>" value="<?=$value['text']?>">*/?>
						</div>
					</div>
				<?endif;?>
			<?endforeach;?>

			<div class="group_menu">
				<a href="#" class="js_group">
					<span class="text">Сгруппировать</span>
					<span class="icon"></span>
				</a>
			</div>
		</div>
	</div>
	<div class="form_image_zoom">
		<a href="#" class="plus"></a>
		<a href="#" class="minus"></a>
		<a href="#" class="hide"></a>
	</div>
</div>


<div class="modal-wrap" data-id="<?=$arResult["ID"]?>">
	<div class="modal" id="metadataModal" tabindex="-1" role="dialog" aria-hidden="true">
		<div class="modal-overlay"></div>
		<div class="modal-dialog" role="document">
			<div class="modal-content">
				<a href="#" class="modal-close js-modal-close">
					<svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M17 2L2 17" stroke="#E1E3ED" stroke-width="2" stroke-linecap="square" stroke-linejoin="round" />
						<path d="M2 2L17 17" stroke="#E1E3ED" stroke-width="2" stroke-linecap="square" stroke-linejoin="round" />
					</svg>
				</a>
				<div class="modal-body">
					<div class="modal-title">Метаданные для листа</div>
					<form>
						<input type="hidden" name="defailt_vid" value="<?=$arResult["PROPERTIES"]["VID"]["VALUE_ENUM_ID"]?>">
						<input type="hidden" name="defailt_god" value="<?=$arResult["PROPERTIES"]["GOD"]["VALUE"]?>">
						<div class="input">
							<label for="#vid">Вид документа</label>
							<select id="vid" name="vid" data-placeholder="Выберите из списка">
								<option value="">Выберите из списка</option>
								<?$propertyVid = CIBlockPropertyEnum::GetList(Array("DEF"=>"DESC", "SORT"=>"ASC"), Array("IBLOCK_ID"=> $arParams["IBLOCK_ID"], "CODE"=>"VID"));
								while($vid_fields = $propertyVid->GetNext()):?>
									<option value="<?=$vid_fields["ID"]?>"<?echo ($vidSearch && $vid_fields["XML_ID"] == $vidSearch)?' selected':'';?>><?=$vid_fields["XML_ID"]?></option>
								<?endwhile;?>
							</select>
						</div>
						<div class="input">
							<label for="#god">Год</label>
							<input id="god" type="text" value="<?echo ($godSearch)? $godSearch:$arResult["PROPERTIES"]["GOD"]["VALUE"];?>" name="god" placeholder="Введите текст" />
						</div>
						<div class="input">
							<label for="#type">Тип события</label>
							<select id="type" name="type" data-placeholder="Выберите из списка">
								<?$propertyType = CIBlockPropertyEnum::GetList(Array("DEF"=>"DESC", "SORT"=>"ASC"), Array("IBLOCK_ID"=> $arParams["IBLOCK_ID"], "CODE"=>"TYPE"));
								while($type_fields = $propertyType->GetNext()):?>
									<option value="<?=$type_fields["ID"]?>"<?echo ($typeSearch && $type_fields["XML_ID"] == $typeSearch)?' selected':'';?>><?=$type_fields["XML_ID"]?></option>
								<?endwhile;?>
							</select>
						</div>
						<div class="buttons">
							<input type="submit" name="submit" value="Применить" class="btn">
							<a href="#" class="btn btn_border js-modal-close">Отмена</a>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>
	<div class="modal" id="messageModal" tabindex="-1" role="dialog" aria-hidden="true">
		<div class="modal-overlay"></div>
		<div class="modal-dialog modal_message" role="document">
			<div class="modal-content">
				<a href="#" class="modal-close js-modal-close">
					<svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M17 2L2 17" stroke="#E1E3ED" stroke-width="2" stroke-linecap="square" stroke-linejoin="round" />
						<path d="M2 2L17 17" stroke="#E1E3ED" stroke-width="2" stroke-linecap="square" stroke-linejoin="round" />
					</svg>
				</a>
				<div class="modal-body">
					<div class="modal-title">Вы уверены, что хотите заменить значение в полях Вид документа/Год?</div>
					<div class="icon_message"></div>
					<div class="buttons">
						<a href="#" class="btn js_metadata_submit">Да</a>
						<a href="#" class="btn btn_border js-modal-close">Отмена</a>
					</div>
				</div>
			</div>
		</div>
	</div>
	<div class="modal" id="periodModal" tabindex="-1" role="dialog" aria-hidden="true">
		<div class="modal-overlay"></div>
		<div class="modal-dialog" role="document">
			<div class="modal-content">
				<a href="#" class="modal-close js-modal-close">
					<svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M17 2L2 17" stroke="#E1E3ED" stroke-width="2" stroke-linecap="square" stroke-linejoin="round" />
						<path d="M2 2L17 17" stroke="#E1E3ED" stroke-width="2" stroke-linecap="square" stroke-linejoin="round" />
					</svg>
				</a>
				<div class="modal-body">
					<div class="modal-title">Задать период для листа</div>
					<form>
						<div class="input">
							<label for="#month">Месяц</label>
							<select id="month" name="month" data-placeholder="Выберите из списка">
								<option value="1">01</option>
								<option value="2">02</option>
								<option value="3">03</option>
								<option value="4">04</option>
								<option value="5">05</option>
								<option value="6">06</option>
								<option value="7">07</option>
								<option value="8">08</option>
								<option value="9">09</option>
								<option value="10">10</option>
								<option value="11">11</option>
								<option value="12">12</option>
							</select>
						</div>
						<div class="buttons">
							<input type="submit" name="submit" value="Применить" class="btn">
							<a href="#" class="btn btn_border js-modal-close">Отмена</a>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>
	<div class="modal" id="recordingModal" tabindex="-1" role="dialog" aria-hidden="true">
		<div class="modal-overlay"></div>
		<div class="modal-dialog modal-lg" role="document">
			<div class="modal-content">
				<a href="#" class="modal-close js-modal-close">
					<svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M17 2L2 17" stroke="#E1E3ED" stroke-width="2" stroke-linecap="square" stroke-linejoin="round" />
						<path d="M2 2L17 17" stroke="#E1E3ED" stroke-width="2" stroke-linecap="square" stroke-linejoin="round" />
					</svg>
				</a>
				<div class="modal-body">
					<div class="modal-title">Создание записи события</div>
					<div class="form_row">
						<div class="form_left">
							<div class="h3">Данные события</div>
						</div>
						<div class="form_right">
							<div class="h3">Выделенные блоки</div>
						</div>
					</div>
					<form>
						<div class="form_border">
							<div class="form_row">
								<div class="form_left">
									<div class="input">
										<label for="#POL">Пол</label>
										<select id="POL" name="POL" data-placeholder="Выберите из списка">
											<option value="Мужской">Мужской</option>
											<option value="Женский">Женский</option>
											<?/*$propertyPol = CIBlockPropertyEnum::GetList(Array("DEF"=>"DESC", "SORT"=>"ASC"), Array("IBLOCK_ID"=> $arParams["IBLOCK_ID"], "CODE"=>"POL"));
											while($pol_fields = $propertyPol->GetNext()):?>
												<option value="<?=$pol_fields["ID"]?>"<?echo ($pol_fields["VALUE"] == $arResult["PROPERTIES"]["POL"]["VALUE"])?' selected':'';?>><?=$pol_fields["VALUE"]?></option>
											<?endwhile;*/?>
										</select>
									</div>
								</div>
								<div class="form_right">
									<div class="drop_title">
										<span class="text">Переместите соответствующие блоки</span>
										<span class="icon"></span>
									</div>
								</div>
							</div>
							<div class="form_row drop_wrapper">
								<div class="form_left">
									<div class="input">
										<label for="#COUNT_OF_BIRTHS">Счет родившихся</label>
										<input id="COUNT_OF_BIRTHS" type="text" value="" name="COUNT_OF_BIRTHS" placeholder="" class="droppable" />
									</div>
								</div>
								<div class="form_right">
									<div class="drop_value">
										<span></span>
										<span class="drop_value_action"></span>
									</div>
								</div>
							</div>
							<div class="form_row drop_wrapper">
								<div class="form_left">
									<div class="input">
										<label for="#BIRTHDAY">День рождения</label>
										<input id="BIRTHDAY" type="text" value="" name="BIRTHDAY" placeholder="" class="droppable" />
									</div>
								</div>
								<div class="form_right">
									<div class="drop_value">
										<span></span>
										<span class="drop_value_action"></span>
									</div>
								</div>
							</div>
							<div class="form_row drop_wrapper">
								<div class="form_left">
									<div class="input">
										<label for="#BAPTISM_DAY">День крещения</label>
										<input id="BAPTISM_DAY" type="text" value="" name="BAPTISM_DAY" placeholder="" class="droppable" />
									</div>
								</div>
								<div class="form_right">
									<div class="drop_value">
										<span></span>
										<span class="drop_value_action"></span>
									</div>
								</div>
							</div>
							<div class="form_row drop_wrapper">
								<div class="form_left">
									<div class="input">
										<label for="#NAME_BORN">Имя рожденного</label>
										<input id="NAME_BORN" type="text" value="" name="NAME_BORN" placeholder="" class="droppable" />
									</div>
								</div>
								<div class="form_right">
									<div class="drop_value">
										<span></span>
										<span class="drop_value_action"></span>
									</div>
								</div>
							</div>
							<div class="form_row drop_wrapper">
								<div class="form_left">
									<div class="input">
										<label for="#PARENTS_DETAILS">Данные родителей</label>
										<textarea id="PARENTS_DETAILS" name="PARENTS_DETAILS" placeholder="" class="droppable"></textarea>
									</div>
								</div>
								<div class="form_right">
									<div class="drop_value">
										<span></span>
										<span class="drop_value_action"></span>
									</div>
								</div>
							</div>
							<div class="form_row drop_wrapper">
								<div class="form_left">
									<div class="input">
										<label for="#RECEIVER_DATA">Данные восприемников</label>
										<textarea id="RECEIVER_DATA" name="RECEIVER_DATA" placeholder="" class="droppable"></textarea>
									</div>
								</div>
								<div class="form_right">
									<div class="drop_value">
										<span></span>
										<span class="drop_value_action"></span>
									</div>
								</div>
							</div>
							<div class="form_row drop_wrapper">
								<div class="form_left">
									<div class="input">
										<label for="#WHO_BAPTISM">Кто совершил таинство крещения</label>
										<textarea id="WHO_BAPTISM" name="WHO_BAPTISM" placeholder="" class="droppable"></textarea>
									</div>
								</div>
								<div class="form_right">
									<div class="drop_value">
										<span></span>
										<span class="drop_value_action"></span>
									</div>
								</div>
							</div>
						</div>
							<div class="form_row">
								<div class="form_left">
								</div>
								<div class="form_right">
									<div class="buttons">
										<input type="submit" name="submit" value="Применить" class="btn">
										<a href="#" class="btn btn_border js-modal-close">Отмена</a>
									</div>
								</div>
							</div>
					</form>
				</div>
			</div>
		</div>
	</div>
</div>